import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Award } from "lucide-react-native";
import { colors } from "../constants/theme";

export function BadgeCard({
  name,
  color,
  unlocked,
}: {
  name: string;
  color: string;
  unlocked: boolean;
}) {
  return (
    <View style={[styles.card, !unlocked && styles.locked]}>
      <Award size={28} color={color} />
      <Text style={styles.title}>{name}</Text>
      <Text style={styles.status}>{unlocked ? "Unlocked" : "Locked"}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.06)",
    padding: 14,
    borderRadius: 18,
    alignItems: "center",
    gap: 8,
  },
  locked: {
    opacity: 0.45,
  },
  title: {
    color: colors.text,
    fontWeight: "700",
    textAlign: "center",
  },
  status: {
    color: colors.subtext,
    fontSize: 12,
  },
});
