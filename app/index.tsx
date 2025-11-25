import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useRouter } from "expo-router";

export default function Page() {
  const router = useRouter();

  async function loadToken() {
    if (!await AsyncStorage.getItem('token')) {
      router.replace('/login');
    } else {
      router.replace('/home');
    }
  }

  useEffect(() => {
    loadToken();
  });
}