import React, { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ConfettiCannon from "react-native-confetti-cannon";
import { Card } from "../components/Card";
import { ProgressBar } from "../components/ProgressBar";
import { Screen } from "../components/Screen";
import { StatPill } from "../components/StatPill";
import { badges, colors } from "../constants/theme";
import { useAuth } from "../context/AuthContext";

export function HomeScreen({ navigation }: any) {
  const { user } = useAuth();

  const nextBadge = useMemo(() => badges.find((badge) => !user?.badges.includes(badge.id)) ?? badges[badges.length - 1], [user]);
  const progressRatio = Math.min(1, (user?.points ?? 0) / nextBadge.requiredPoints);

  return (
    <Screen>
      {(user?.points ?? 0) >= 90 && <ConfettiCannon count={60} origin={{ x: 180, y: 0 }} fadeOut />}
      <Text style={styles.title}>Welcome back, {user?.fullName}</Text>
      <Text style={styles.subtitle}>Your QA game hub is ready.</Text>

      <Card>
        <View style={styles.row}>
          <StatPill label="Points" value={user?.points ?? 0} />
          <StatPill label="Streak" value={`${user?.streak ?? 0} day`} />
          <StatPill label="Badges" value={user?.badges.length ?? 0} />
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Progress to next badge</Text>
        <Text style={styles.badgeText}>{nextBadge.name}</Text>
        <ProgressBar progress={progressRatio} />
        <Text style={styles.helper}>{user?.points ?? 0} / {nextBadge.requiredPoints} points</Text>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Quick start</Text>
        <Text style={styles.helper}>Jump into a 10-question challenge and score PASS / FAIL like the real QA form.</Text>
        <Pressable style={styles.cta} onPress={() => navigation.navigate("QuizPlayer", { category: "QA Form & Rubric" })}>
          <Text style={styles.ctaText}>Start quick quiz</Text>
        </Pressable>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>Ideas already added</Text>
        <Text style={styles.helper}>• Streaks  • badges  • confetti  • library search  • leaderboard  • matrix references  • FLYus section</Text>
        <Text style={[styles.helper, { marginTop: 8 }]}>Made by Valdemir Junior</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 28, fontWeight: "800" },
  subtitle: { color: colors.subtext, marginTop: 6, marginBottom: 14 },
  sectionTitle: { color: colors.text, fontWeight: "800", fontSize: 18, marginBottom: 10 },
  badgeText: { color: colors.gold, fontSize: 20, fontWeight: "800", marginBottom: 10 },
  helper: { color: colors.subtext, marginTop: 10, lineHeight: 20 },
  row: { flexDirection: "row", gap: 10, justifyContent: "space-between" },
  cta: {
    marginTop: 14,
    backgroundColor: colors.gold,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: "center",
  },
  ctaText: { color: "#2A1B00", fontWeight: "900" },
});
