import { Link } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

export default function Page() {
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
        <Link
          href="/onboarding/final"
          style={{
            color: "#007AFF",
            fontSize: 16,
            fontWeight: "bold",
          }}
        >
          Continue
        </Link>
      </View>
    </React.Fragment>
  );
}
