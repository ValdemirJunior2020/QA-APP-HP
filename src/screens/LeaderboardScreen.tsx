import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { Screen } from "../components/Screen";
import { Card } from "../components/Card";
import { colors } from "../constants/theme";

const mockLeaders = [
  { rank: 1, name: "QA Admin", callCenter: "HotelPlanner QA", points: 540 },
  { rank: 2, name: "Concentrix Trainer", callCenter: "Concentrix", points: 420 },
  { rank: 3, name: "WNS Coach", callCenter: "WNS", points: 390 },
  { rank: 4, name: "Buwelo Lead", callCenter: "Buwelo", points: 360 },
];

export function LeaderboardScreen() {
  return (
    <Screen>
      <Text style={styles.title}>Leaderboard</Text>
      <Text style={styles.subtitle}>Global ranking for your QA game build.</Text>

      {mockLeaders.map((leader) => (
        <Card key={leader.rank}>
          <View style={styles.row}>
            <Text style={styles.rank}>#{leader.rank}</Text>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{leader.name}</Text>
              <Text style={styles.callCenter}>{leader.callCenter}</Text>
            </View>
            <Text style={styles.points}>{leader.points}</Text>
          </View>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 28, fontWeight: "800" },
  subtitle: { color: colors.subtext, marginTop: 6, marginBottom: 14 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  rank: { color: colors.gold, fontWeight: "900", fontSize: 22, width: 42 },
  name: { color: colors.text, fontWeight: "800", fontSize: 17 },
  callCenter: { color: colors.subtext, marginTop: 4 },
  points: { color: colors.teal, fontWeight: "900", fontSize: 20 },
});
