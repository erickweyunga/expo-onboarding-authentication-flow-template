import { useAuthStore } from "@/src/hooks/use-store";
import React from "react";
import { Button, View } from "react-native";

export default function Page() {
  const { logIn, triggerAccountCreation, shouldCreateAccount } = useAuthStore();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
      }}
    >
      <Button onPress={() => logIn()} title="Sign In" />

      {!shouldCreateAccount && (
        <Button
          onPress={() => triggerAccountCreation()}
          title="Go to sign up"
        />
      )}
    </View>
  );
}
