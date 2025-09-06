import { useAuthStore } from "@/src/hooks/use-store";
import { Stack } from "expo-router";
import React from "react";

const AuthLayout = () => {
  const { shouldCreateAccount } = useAuthStore();

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!shouldCreateAccount}>
        <Stack.Screen name="sign-in" />
      </Stack.Protected>

      <Stack.Protected guard={shouldCreateAccount}>
        <Stack.Screen name="register" />
      </Stack.Protected>
    </Stack>
  );
};

export default AuthLayout;
