import LoadingWrapper from "@/components/LoadingWrapper";
import { useAuth } from "@/context/AuthContext";
import { Stack } from "expo-router";
import React from "react";

export default function TabLayout() {
  const { isLoading, user } = useAuth();

  return (
    <LoadingWrapper isLoading={isLoading}>
      {user ? (
        <Stack
          screenOptions={{
            headerShown: false
          }}
        >
          <Stack.Screen name="index" options={{ headerShown: false }} />
        </Stack>
      ) : (
        <Stack
          initialRouteName="login"
          screenOptions={{
            headerShown: false
          }}
        >
          <Stack.Screen name="login" options={{ headerShown: false }} />
          <Stack.Screen name="signup" options={{ headerShown: false }} />
        </Stack>
      )}
    </LoadingWrapper>
  );
}
