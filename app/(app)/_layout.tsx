import { Stack } from "expo-router";
import * as React from "react";

const AppLayout = () => {
  return (
    <Stack>
      <Stack.Screen name="index" />
    </Stack>
  );
};

export default AppLayout;
