import "dotenv/config";
import express from "express";
import cors from "cors";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import multer from "multer";
import path from "path";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());

// Uploaded pictures are saved in /uploads and served at /uploads/<file>
fs.mkdirSync("uploads", { recursive: true });
app.use("/uploads", express.static("uploads"));

const upload = multer({
  storage: multer.diskStorage({
    destination: "uploads",
    filename: (req, file, cb) =>
      cb(null, `${Date.now()}-${Math.round(Math.random() * 1e6)}${path.extname(file.originalname)}`),
  }),
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) =>
    file.mimetype.startsWith("image/")
      ? cb(null, true)
      : cb(new Error("Only image files are allowed")),
});

// Wrapper so upload errors come back as JSON instead of crashing
const uploadImage = (req, res, next) => {
  upload.single("image")(req, res, (err) => {
    if (err) return res.status(400).json({ error: err.message });
    next();
  });
};

const JWT_SECRET = process.env.JWT_SECRET;

// A pool keeps a few connections open and reuses them
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  connectionLimit: 10,
});

const signToken = (user) =>
  jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: "7d" });

const publicUser = ({ id, name, username, email }) => ({ id, name, username, email });

function requireAuth(req, res, next) {
  const token = req.headers.authorization?.replace("Bearer ", "");
  if (!token) return res.status(401).json({ error: "Not logged in" });
  try {
    req.userId = jwt.verify(token, JWT_SECRET).id;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired token" });
  }
}

app.post("/auth/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password || password.length < 6) {
    return res.status(400).json({ error: "Name, email and a 6+ char password are required" });
  }
  const username = email.split("@")[0].toLowerCase();
  try {
    const hash = await bcrypt.hash(password, 10);
    const [result] = await db.execute(
      "INSERT INTO users (name, username, email, password_hash) VALUES (?, ?, ?, ?)",
      [name, username, email.toLowerCase(), hash]
    );
    const [rows] = await db.execute("SELECT * FROM users WHERE id = ?", [result.insertId]);
    res.status(201).json({ token: signToken(rows[0]), user: publicUser(rows[0]) });
  } catch (e) {
    if (e.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ error: "Email or username already taken" });
    }
    console.error(e);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.post("/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const [rows] = await db.execute("SELECT * FROM users WHERE email = ?", [
      (email ?? "").toLowerCase(),
    ]);
    const user = rows[0];
    if (!user || !(await bcrypt.compare(password ?? "", user.password_hash))) {
      return res.status(401).json({ error: "Wrong email or password" });
    }
    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.get("/me", requireAuth, async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM users WHERE id = ?", [req.userId]);
    if (!rows[0]) return res.status(404).json({ error: "User not found" });
    res.json(publicUser(rows[0]));
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// ---------- POSTS ----------

const POST_SELECT = `
  SELECT p.*, u.name AS author_name, u.username AS author_username
  FROM posts p JOIN users u ON u.id = p.user_id`;

function toPost(row, req) {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    image: row.image ? `${req.protocol}://${req.get("host")}/uploads/${row.image}` : null,
    created_at: row.created_at,
    updated_at: row.updated_at,
    user: { id: row.user_id, name: row.author_name, username: row.author_username },
  };
}

function removeFile(name) {
  if (name) fs.unlink(path.join("uploads", name), () => {});
}

function validatePost(title, description) {
  if (!title) return "Title is required";
  if (title.length > 150) return "Title must be 150 characters or less";
  if (!description) return "Description is required";
  return null;
}

// List all posts (newest first)
app.get("/api/post", requireAuth, async (req, res) => {
  const [rows] = await db.execute(`${POST_SELECT} ORDER BY p.created_at DESC`);
  res.json(rows.map((r) => toPost(r, req)));
});

// One post (for the details screen)
app.get("/api/post/:id", requireAuth, async (req, res) => {
  const [rows] = await db.execute(`${POST_SELECT} WHERE p.id = ?`, [req.params.id]);
  if (!rows[0]) return res.status(404).json({ error: "Post not found" });
  res.json(toPost(rows[0], req));
});

// Create
app.post("/api/post", requireAuth, uploadImage, async (req, res) => {
  const title = String(req.body?.title ?? "").trim();
  const description = String(req.body?.description ?? "").trim();

  const problem = validatePost(title, description);
  if (problem) {
    removeFile(req.file?.filename);
    return res.status(400).json({ error: problem });
  }

  const [result] = await db.execute(
    "INSERT INTO posts (user_id, title, description, image) VALUES (?, ?, ?, ?)",
    [req.userId, title, description, req.file?.filename ?? null]
  );
  const [rows] = await db.execute(`${POST_SELECT} WHERE p.id = ?`, [result.insertId]);
  res.status(201).json(toPost(rows[0], req));
});

// Update: title, description, and optionally a new image (no image sent = keep the old one)
app.put("/api/post/:id", requireAuth, uploadImage, async (req, res) => {
  const [found] = await db.execute("SELECT * FROM posts WHERE id = ?", [req.params.id]);
  const post = found[0];

  if (!post) {
    removeFile(req.file?.filename);
    return res.status(404).json({ error: "Post not found" });
  }
  if (post.user_id !== req.userId) {
    removeFile(req.file?.filename);
    return res.status(403).json({ error: "You can only edit your own posts" });
  }

  const title = String(req.body?.title ?? "").trim();
  const description = String(req.body?.description ?? "").trim();
  const problem = validatePost(title, description);
  if (problem) {
    removeFile(req.file?.filename);
    return res.status(400).json({ error: problem });
  }

  const image = req.file ? req.file.filename : post.image;
  await db.execute(
    "UPDATE posts SET title = ?, description = ?, image = ? WHERE id = ?",
    [title, description, image, post.id]
  );
  if (req.file) removeFile(post.image); // delete the replaced picture

  const [rows] = await db.execute(`${POST_SELECT} WHERE p.id = ?`, [post.id]);
  res.json(toPost(rows[0], req));
});

// Delete
app.delete("/api/post/:id", requireAuth, async (req, res) => {
  const [found] = await db.execute("SELECT * FROM posts WHERE id = ?", [req.params.id]);
  const post = found[0];

  if (!post) return res.status(404).json({ error: "Post not found" });
  if (post.user_id !== req.userId) {
    return res.status(403).json({ error: "You can only delete your own posts" });
  }

  await db.execute("DELETE FROM posts WHERE id = ?", [post.id]);
  removeFile(post.image);
  res.json({ message: "Post deleted" });
});

// Catch-all: any unexpected error becomes JSON instead of an HTML page
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});

// Fail fast if MySQL isn't reachable
try {
  await db.query("SELECT 1");
  console.log("Connected to MySQL");
} catch (e) {
  console.error("Cannot connect to MySQL. Is XAMPP's MySQL running?", e.message);
  process.exit(1);
}

app.listen(3000, "0.0.0.0", () => console.log("API running on :3000"));