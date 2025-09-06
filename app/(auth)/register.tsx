import { useAuthStore } from "@/src/hooks/use-store";
import React from "react";
import { Button, View } from "react-native";

export default function Page() {
  const { createAccount, shouldCreateAccount } = useAuthStore();

  const handleGoToLogin = () => {
    useAuthStore.setState({ shouldCreateAccount: false });
  };

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        gap: 16,
      }}
    >
      <Button onPress={() => createAccount()} title="Register" />

      {shouldCreateAccount && (
        <Button onPress={handleGoToLogin} title="Go to login" />
      )}
    </View>
  );
}
