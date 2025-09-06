import { useAuthStore } from "@/src/hooks/use-store";
import React from "react";
import { Button, Text, View } from "react-native";

export default function Page() {
  const { completeOnboarding } = useAuthStore();
  return (
    <React.Fragment>
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Welcome to our app!</Text>
        <Button title="Get Started" onPress={() => completeOnboarding()} />
      </View>
    </React.Fragment>
  );
}
