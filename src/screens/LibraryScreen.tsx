import React, { useMemo, useState } from "react";
import { StyleSheet, Text, TextInput } from "react-native";
import { Screen } from "../components/Screen";
import { Card } from "../components/Card";
import { colors } from "../constants/theme";
import qaForm from "../data/qaForm.json";
import rubric from "../data/rubric.json";
import matrixReference from "../data/matrixReference.json";
import voiceMatrix from "../data/voiceMatrix.json";
import ticketMatrix from "../data/ticketMatrix.json";

const records = [
  ...(qaForm as any[]).map((item) => ({ type: "QA Form", title: item.criterion, details: item.keyChecks })),
  ...(rubric as any[]).map((item) => ({ type: "Rubric", title: item.criterion, details: item.fullReason })),
  ...(matrixReference as any[]).map((item) => ({ type: "Matrix Ref", title: item.criterion, details: item.evaluatorCheck })),
  ...(voiceMatrix as any[]).map((item) => ({ type: "Voice Matrix", title: item.scenario, details: item.instructions })),
  ...(ticketMatrix as any[]).map((item) => ({ type: "Ticket Matrix", title: item.scenario, details: item.instructions })),
];

export function LibraryScreen() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(
    () =>
      records.filter((item) =>
        `${item.type} ${item.title} ${item.details}`.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 50),
    [query]
  );

  return (
    <Screen>
      <Text style={styles.title}>Reference Library</Text>
      <Text style={styles.subtitle}>Search the QA form, rubric, and matrix content offline.</Text>
      <TextInput
        style={styles.input}
        placeholder="Search criteria, scenario, refund, FLYus..."
        placeholderTextColor="#7EA0B7"
        value={query}
        onChangeText={setQuery}
      />

      {filtered.map((item, index) => (
        <Card key={`${item.type}-${item.title}-${index}`}>
          <Text style={styles.type}>{item.type}</Text>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <Text style={styles.cardText}>{item.details}</Text>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 28, fontWeight: "800" },
  subtitle: { color: colors.subtext, marginTop: 6, marginBottom: 14 },
  input: {
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 13,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: 12,
  },
  type: { color: colors.gold, fontWeight: "800", marginBottom: 8 },
  cardTitle: { color: colors.text, fontWeight: "800", fontSize: 18, marginBottom: 8 },
  cardText: { color: colors.subtext, lineHeight: 20 },
});
