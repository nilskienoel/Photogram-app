import Button from "@/src/components/button";
import Input from "@/src/components/input";
import { router } from "expo-router";
import { Image, Text, View } from "react-native";

export default function Register() {
  return (
    <View style={{maxWidth: 900, margin: 'auto'}}>
      <View className="pt-2 pb-24 px-7">
        <Image
          source={require("@/assets/images/Photogram.png")}
          style={{ width: 100, height: 140, margin: 'auto', aspectRatio: 2 / 1 }}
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
          />
        </View>

        <View className="mt-6">
          <Button
            label="Register"
            variant="primary"
            onPress={() => router.push("/home")}
          />
        </View>

        <View className="px-7 items-center mt-2 mb-6">
          <Text className="text-base font-normal text-ink text-center">
            Already have an account?{" "}
            <Text
              className="font-medium text-brand-"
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