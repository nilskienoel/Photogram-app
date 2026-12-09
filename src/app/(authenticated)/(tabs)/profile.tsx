import Button from "@/src/components/button";
import { api } from "@/src/lib/api";
import { clearToken } from "@/src/lib/auth";
import { router } from "expo-router";
import { AtSign, LogOut, Mail, User } from "lucide-react-native";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, Pressable, Text, View } from "react-native";

type Me = {
  id: number;
  name: string;
  username: string;
  email: string;
};

// Still hardcoded until we build posts and followers
const STATS = [
  { value: "50", label: "Posts" },
  { value: "5,645", label: "Followers" },
  { value: "348", label: "Following" },
];

export default function Profile() {
  const [me, setMe] = useState<Me | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api<Me>("/me")
      .then(setMe)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleLogout() {
    await clearToken();
    router.replace("/login");
  }

  const DETAILS = me
    ? [
        { label: "Full name", value: me.name, Icon: User },
        { label: "Username", value: `@${me.username}`, Icon: AtSign },
        { label: "Email", value: me.email, Icon: Mail },
      ]
    : [];

  return (
    <View className="flex-1 bg-white mt-4">
      <View className="items-center pt-16">
        <View className="w-[136px] h-[136px] rounded-full border-4 border-brand items-center justify-center">
          <Image
            source={require("@/assets/post/Profilepic.jpg")}
            style={{ width: 120, height: 120, borderRadius: 60 }}
            className="bg-orange-400"
          />
        </View>

        {loading ? (
          <ActivityIndicator className="mt-6" />
        ) : me ? (
          <>
            <Text className="mt-4 text-2xl font-bold text-ink">{me.name}</Text>
            <Text className="text-muted">@{me.username}</Text>
          </>
        ) : (
          <Text className="mt-4 text-red-500 text-center px-6">{error}</Text>
        )}
      </View>

      {/* Stats */}
      <View className="flex-row mt-6 mx-6 py-4">
        {STATS.map((s) => (
          <View key={s.label} className="flex-1 items-center">
            <Text className="text-xl font-bold text-ink">{s.value}</Text>
            <Text className="mt-0.5 text-sm text-muted">{s.label}</Text>
          </View>
        ))}
      </View>

      <View className="text-base mt-2 px-6 gap-3 font-semibold">
        <Button label="Edit profile" />
        <Button label="Share profile" variant="outline" onPress={() => {}} />
      </View>

      {/* Personal details */}
      {me && (
        <View className="mx-6 mt-2">
          <Text className="text-lg font-bold text-ink mb-2">
            Personal details
          </Text>

          {DETAILS.map(({ label, value, Icon }, i) => (
            <View
              key={label}
              className={`flex-row items-center gap-4 py-3 ${
                i > 0 ? "border-t border-gray-200" : ""
              }`}
            >
              <View className="w-10 h-10 rounded-xl bg-brand-light items-center justify-center">
                <Icon size={20} color="#111827" strokeWidth={2} />
              </View>
              <View className="flex-1">
                <Text className="text-sm text-muted">{label}</Text>
                <Text className="mt-0.5 text-base font-medium text-ink">
                  {value}
                </Text>
              </View>
            </View>
          ))}
        </View>
      )}

      <View className="mt-6 px-6 gap-3">
        <Pressable
          onPress={handleLogout}
          className="h-12 flex-row items-center justify-center gap-2 rounded-xl border border-gray-300 active:bg-gray-100"
        >
          <LogOut size={20} color="#EF4444" strokeWidth={2} />
          <Text className="text-base font-semibold text-red-500">Log out</Text>
        </Pressable>
      </View>
    </View>
  );
}