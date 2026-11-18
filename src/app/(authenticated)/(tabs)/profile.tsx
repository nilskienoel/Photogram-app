import Button from "@/src/components/button";
import { router } from "expo-router";
import { AtSign, Mail, User } from "lucide-react-native";
import { LogOut } from "lucide-react-native";
import { Pressable, Image, Text, View } from "react-native";

const STATS = [
  { value: "50", label: "Posts" },
  { value: "5,645", label: "Followers" },
  { value: "348", label: "Following" },
];

const DETAILS = [
  { label: "Full name", value: "Noel Dadios", Icon: User },
  { label: "Username", value: "@nilskieboy", Icon: AtSign },
  { label: "Email", value: "nilskie@example.com", Icon: Mail },
];

export default function Profile() {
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

        <Text className="mt-4 text-2xl font-bold text-ink">Nilskie</Text>
        <Text className="text-muted">@nilskieboy</Text>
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
        <Button
          label="Edit profile"
          // onPress={() => router.push("/edit-profile")}
        />
        <Button label="Share profile" variant="outline" onPress={() => {}} />
      </View>

      {/* Personal details */}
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

      <View className="mt-6 px-6 gap-3">
        <Pressable
          onPress={() => router.replace("/login")}
          className="h-12 flex-row items-center justify-center gap-2 rounded-xl border border-gray-300 active:bg-gray-100"
        >
          <LogOut size={20} color="#EF4444" strokeWidth={2} />
          <Text className="text-base font-semibold text-red-500">Log out</Text>
        </Pressable>
      </View>
    </View>
  );
}
