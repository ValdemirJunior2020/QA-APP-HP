import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import { colors } from "../constants/theme";

export function QuestionOption({
  label,
  onPress,
  selected,
  correct,
  reveal,
}: {
  label: string;
  onPress: () => void;
  selected: boolean;
  correct: boolean;
  reveal: boolean;
}) {
  const backgroundColor = !reveal
    ? "rgba(255,255,255,0.05)"
    : correct
    ? "rgba(34,197,94,0.18)"
    : selected
    ? "rgba(239,68,68,0.18)"
    : "rgba(255,255,255,0.05)";

  return (
    <Pressable onPress={onPress} style={[styles.option, { backgroundColor }]}>
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  option: {
    borderRadius: 16,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  text: {
    color: colors.text,
    lineHeight: 20,
  },
});
