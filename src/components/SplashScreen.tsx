import { router } from "expo-router";
import { useEffect } from "react";
import { Image, Text, View } from "react-native";

export default function Splash() {
  useEffect(() => {
    const timer = setTimeout(() => router.replace("/login"), 2400);
    return () => clearTimeout(timer);
  }, []);

  return (
    <View className="flex-1 items-center justify-center" style={{backgroundColor: 'FFEDD5'}}>
      <Image
        source={require("@/assets/images/Photogram.png")}
        style={{ width: 200, height: 200, aspectRatio: 16/9}}
        resizeMode="contain"
      />

      <Text className="text-base text-ink/40 text-center px-8">
        Share your moments with your family and friends.
      </Text>
    </View>
  );
}