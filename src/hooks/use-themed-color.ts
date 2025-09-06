import { useColorScheme } from "react-native";
import { Colors } from "@/constants/colors";

export type ThemeColorKeys = keyof (typeof Colors)["light"];

export function useThemeColor(
  overrides?: { light?: string; dark?: string },
  colorKey: ThemeColorKeys = "background",
): string {
  const colorScheme = useColorScheme(); // 'light' | 'dark'

  if (colorScheme === "dark") {
    return overrides?.dark ?? Colors.dark[colorKey];
  }
  return overrides?.light ?? Colors.light[colorKey];
}
