import { useAuthStore } from "@/src/hooks/use-store";
import React from "react";
import { Button, Text, View } from "react-native";

export default function Page() {
  const { logOut } = useAuthStore();
  return (
    <React.Fragment>
      <View>
        <Text>Hello World!</Text>
        <Button title="Logout" onPress={() => logOut()} />
      </View>
    </React.Fragment>
  );
}
