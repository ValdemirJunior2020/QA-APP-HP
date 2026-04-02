import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";
import categories from "../data/categories.json";
import { Card } from "../components/Card";
import { Screen } from "../components/Screen";
import { colors } from "../constants/theme";

export function QuizzesScreen({ navigation }: any) {
  return (
    <Screen>
      <Text style={styles.title}>Quiz Categories</Text>
      <Text style={styles.subtitle}>Built from your QA form, rubric, service matrix, and flight rules.</Text>

      {(categories as any[]).map((category) => (
        <Pressable key={category.id} onPress={() => navigation.navigate("QuizPlayer", { category: category.title })}>
          <Card>
            <Text style={styles.cardTitle}>{category.title}</Text>
            <Text style={styles.cardText}>{category.description}</Text>
            <Text style={styles.count}>{category.questionCount} questions</Text>
          </Card>
        </Pressable>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 28, fontWeight: "800" },
  subtitle: { color: colors.subtext, marginTop: 6, marginBottom: 16 },
  cardTitle: { color: colors.text, fontWeight: "800", fontSize: 18, marginBottom: 8 },
  cardText: { color: colors.subtext, lineHeight: 20 },
  count: { color: colors.gold, marginTop: 10, fontWeight: "700" },
});
