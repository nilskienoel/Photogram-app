import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

const KEY = "photogram_token";

export async function saveToken(token: string) {
  if (Platform.OS === "web") return localStorage.setItem(KEY, token);
  await SecureStore.setItemAsync(KEY, token);
}

export async function getToken() {
  if (Platform.OS === "web") return localStorage.getItem(KEY);
  return SecureStore.getItemAsync(KEY);
}

export async function clearToken() {
  if (Platform.OS === "web") return localStorage.removeItem(KEY);
  await SecureStore.deleteItemAsync(KEY);
}