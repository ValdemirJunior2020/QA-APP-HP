import React, { useState } from "react";
import { Alert, Image, Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../constants/theme";
import { Screen } from "../components/Screen";
import { Card } from "../components/Card";
import { useAuth } from "../context/AuthContext";

export function LoginScreen() {
  const { login } = useAuth();
  const [email, setEmail] = useState("qa@hotelplanner.com");
  const [password, setPassword] = useState("hotelplanner2026#");
  const [loading, setLoading] = useState(false);

  async function onLogin() {
    try {
      setLoading(true);
      const result = await login(email, password);
      if (!result.ok) {
        Alert.alert("Login failed", result.message ?? "Invalid credentials");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Screen>
      <View style={styles.hero}>
        <Text style={styles.kicker}>HotelPlanner QA Mastery</Text>
        <Text style={styles.title}>Train. Score. Master the Matrix.</Text>
        <Text style={styles.subtitle}>
          Internal learning game for QA, service matrix, voice, ticket, and FLYus flights.
        </Text>
      </View>

      <Card>
        <Text style={styles.sectionTitle}>Open the app</Text>
        <TextInput value={email} onChangeText={setEmail} style={styles.input} placeholder="Email" placeholderTextColor="#7EA0B7" autoCapitalize="none" />
        <TextInput value={password} onChangeText={setPassword} style={styles.input} placeholder="Password" placeholderTextColor="#7EA0B7" secureTextEntry />
        <Pressable onPress={onLogin} disabled={loading} style={styles.button}>
          <LinearGradient colors={[colors.teal, "#0EA5A6"]} style={styles.buttonInner}>
            <Text style={styles.buttonText}>{loading ? "Opening..." : "Open HP Mastery"}</Text>
          </LinearGradient>
        </Pressable>

        <View style={styles.hintBox}>
          <Text style={styles.hint}>Required login for this build</Text>
          <Text style={styles.hintValue}>qa@hotelplanner.com</Text>
          <Text style={styles.hintValue}>hotelplanner2026#</Text>
        </View>
      </Card>

      <Card>
        <Text style={styles.sectionTitle}>What makes the game better</Text>
        <Text style={styles.bullet}>• Daily streaks and badge unlock celebrations</Text>
        <Text style={styles.bullet}>• Global and per-call-center leaderboard</Text>
        <Text style={styles.bullet}>• PASS / FAIL scoring like the real QA form</Text>
        <Text style={styles.bullet}>• Reference library tied to your uploaded files</Text>
        <Text style={styles.bullet}>• Signature footer: made by Valdemir Junior</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { marginBottom: 16, paddingTop: 18 },
  kicker: { color: colors.gold, fontWeight: "700", letterSpacing: 1 },
  title: { color: colors.text, fontSize: 30, fontWeight: "800", marginTop: 8, lineHeight: 36 },
  subtitle: { color: colors.subtext, marginTop: 8, lineHeight: 21 },
  sectionTitle: { color: colors.text, fontSize: 18, fontWeight: "800", marginBottom: 12 },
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
  button: { borderRadius: 16, overflow: "hidden", marginTop: 4, marginBottom: 16 },
  buttonInner: { paddingVertical: 15, alignItems: "center", borderRadius: 16 },
  buttonText: { color: "#04202A", fontWeight: "800", fontSize: 16 },
  hintBox: {
    backgroundColor: "rgba(255,255,255,0.05)",
    borderRadius: 16,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
  },
  hint: { color: colors.subtext, marginBottom: 8 },
  hintValue: { color: colors.text, fontWeight: "700", marginBottom: 3 },
  bullet: { color: colors.subtext, marginBottom: 8, lineHeight: 20 },
});
