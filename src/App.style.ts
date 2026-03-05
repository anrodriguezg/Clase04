import { StyleSheet } from "react-native";
import { colors, space } from "./themes";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: space.lg,      // usa el sistema de espacios
    backgroundColor: colors.background,
  },
  text: {
    color: colors.primary,
    fontSize: 16,
  },
});