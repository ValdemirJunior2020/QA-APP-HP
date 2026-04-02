import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { BadgeCard } from "../components/BadgeCard";
import { Card } from "../components/Card";
import { Screen } from "../components/Screen";
import { badges, colors } from "../constants/theme";
import { useAuth } from "../context/AuthContext";

export function ProfileScreen() {
  const { user, logout } = useAuth();

  return (
    <Screen>
      <Text style={styles.title}>Profile</Text>
      <Text style={styles.subtitle}>{user?.email}</Text>

      <Card>
        <Text style={styles.name}>{user?.fullName}</Text>
        <Text style={styles.meta}>Call center: {user?.callCenter}</Text>
        <Text style={styles.meta}>Agent ID: {user?.agentId}</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Badges</Text>
        <View style={styles.badgeRow}>
          {badges.map((badge) => (
            <BadgeCard
              key={badge.id}
              name={badge.name}
              color={badge.color}
              unlocked={!!user?.badges.includes(badge.id)}
            />
          ))}
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Recent quiz history</Text>
        {(user?.quizHistory ?? []).length === 0 ? (
          <Text style={styles.empty}>No quizzes completed yet.</Text>
        ) : (
          user?.quizHistory.slice(0, 5).map((entry) => (
            <View key={entry.quizId} style={styles.historyRow}>
              <Text style={styles.historyTitle}>{entry.category}</Text>
              <Text style={styles.historyMeta}>{entry.scorePercent}% • {entry.passed ? "PASS" : "FAIL"}</Text>
            </View>
          ))
        )}
      </Card>

      <Pressable style={styles.logoutButton} onPress={logout}>
        <Text style={styles.logoutText}>Logout</Text>
      </Pressable>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 28, fontWeight: "800" },
  subtitle: { color: colors.subtext, marginTop: 6, marginBottom: 14 },
  name: { color: colors.text, fontSize: 22, fontWeight: "800", marginBottom: 8 },
  meta: { color: colors.subtext, marginBottom: 4 },
  sectionTitle: { color: colors.text, fontWeight: "800", fontSize: 18, marginBottom: 12 },
  badgeRow: { flexDirection: "row", gap: 10 },
  empty: { color: colors.subtext },
  historyRow: { marginBottom: 12 },
  historyTitle: { color: colors.text, fontWeight: "700" },
  historyMeta: { color: colors.subtext, marginTop: 4 },
  logoutButton: {
    backgroundColor: "rgba(239,68,68,0.18)",
    borderWidth: 1,
    borderColor: "rgba(239,68,68,0.25)",
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: "center",
  },
  logoutText: { color: "#FCA5A5", fontWeight: "800" },
});
