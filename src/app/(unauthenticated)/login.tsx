import Button from "@/src/components/button";
import Input from "@/src/components/input";
import { api } from "@/src/lib/api";
import { saveToken } from "@/src/lib/auth";
import { router } from "expo-router";
import { useState } from "react";
import { Image, Text, View } from "react-native";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (!email || !password) {
      setError("Please enter your email and password.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const data = await api("/auth/login", {
        method: "POST",
        body: { email: email.trim(), password },
      });
      await saveToken(data.token);
      router.replace("/home");
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ maxWidth: 900, margin: "auto" }}>
      <View className="pb-24 px-7">
        <Image
          source={require("@/assets/images/Photogram.png")}
          style={{ width: 100, height: 140, margin: "auto", aspectRatio: 2 / 1 }}
          resizeMode="contain"
        />
        <Text className="text-2xl font-bold text-ink text-center">
          Welcome back!
        </Text>
        <Text className="mt-1 text-muted text-center">
          Please enter your credentials to log in.
        </Text>

        <View className="mt-6 gap-4">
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
            autoComplete="password"
            autoCorrect={false}
            value={password}
            onChangeText={setPassword}
          />
        </View>

        {error ? (
          <Text className="mt-4 text-center text-red-500">{error}</Text>
        ) : null}

        <View className="mt-6">
          <Button
            label={loading ? "Logging in..." : "Login"}
            variant="primary"
            onPress={handleLogin}
            disabled={loading}
          />
        </View>

        <View className="px-7 items-center mt-2 mb-6">
          <Text className="text-base font-normal text-ink text-center">
            Don't have an account?{" "}
            <Text
              className="font-medium text-brand-dark"
              onPress={() => router.push("/register")}
            >
              Register
            </Text>
          </Text>
        </View>
      </View>
    </View>
  );
}