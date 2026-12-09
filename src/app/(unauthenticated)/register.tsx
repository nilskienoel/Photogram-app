import Button from "@/src/components/button";
import Input from "@/src/components/input";
import { api } from "@/src/lib/api";
import { saveToken } from "@/src/lib/auth";
import { router } from "expo-router";
import { useState } from "react";
import { Image, Text, View } from "react-native";

export default function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleRegister() {
    if (!name || !email || !password) {
      setError("Please fill in all fields.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords don't match.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const data = await api("/auth/register", {
        method: "POST",
        body: { name: name.trim(), email: email.trim(), password },
      });
      await saveToken(data.token);
      router.replace("/login");
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ maxWidth: 900, margin: "auto" }}>
      <View className="pt-2 pb-24 px-7">
        <Image
          source={require("@/assets/images/Photogram.png")}
          style={{ width: 100, height: 140, margin: "auto", aspectRatio: 2 / 1 }}
          resizeMode="contain"
        />
        <Text className="text-2xl font-bold text-ink text-center">
          Create an account
        </Text>
        <Text className="mt-1 text-muted text-center">
          Please fill in your details to register.
        </Text>

        <View className="mt-6 gap-4">
          <Input
            label="Name"
            className="h-11 rounded-lg border border-gray-200 px-3 text-ink mt-2"
            placeholder="Your full name"
            placeholderTextColor="#9CA3AF"
            autoCapitalize="words"
            autoComplete="name"
            value={name}
            onChangeText={setName}
          />
          <Input
            label="Email"
            className="h-11 rounded-lg border border-gray-200 px-3 text-ink mt-2"
            placeholder="youremail@example.com"
            placeholderTextColor="#9CA3AF"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
            autoCorrect={false}
            value={email}
            onChangeText={setEmail}
          />
          <Input
            label="Password"
            className="h-11 rounded-lg border border-gray-200 px-3 text-ink mt-2"
            placeholder="Enter your password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry={true}
            autoCapitalize="none"
            autoComplete="new-password"
            autoCorrect={false}
            value={password}
            onChangeText={setPassword}
          />
          <Input
            label="Confirm Password"
            className="h-11 rounded-lg border border-gray-200 px-3 text-ink mt-2"
            placeholder="Confirm your password"
            placeholderTextColor="#9CA3AF"
            secureTextEntry={true}
            autoCapitalize="none"
            autoComplete="new-password"
            autoCorrect={false}
            value={confirm}
            onChangeText={setConfirm}
          />
        </View>

        {error ? (
          <Text className="mt-4 text-center text-red-500">{error}</Text>
        ) : null}

        <View className="mt-6">
          <Button
            label={loading ? "Creating account..." : "Register"}
            variant="primary"
            onPress={handleRegister}
            disabled={loading}
          />
        </View>

        <View className="px-7 items-center mt-2 mb-6">
          <Text className="text-base font-normal text-ink text-center">
            Already have an account?{" "}
            <Text
              className="font-medium text-brand-dark"
              onPress={() => router.push("/login")}
            >
              Login
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
}