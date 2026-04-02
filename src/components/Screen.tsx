import React from "react";
import { SafeAreaView, ScrollView, StatusBar, StyleSheet, ViewStyle } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { colors } from "../constants/theme";

export function Screen({
  children,
  scroll = true,
  contentStyle,
}: {
  children: React.ReactNode;
  scroll?: boolean;
  contentStyle?: ViewStyle;
}) {
  const content = scroll ? (
    <ScrollView contentContainerStyle={[styles.content, contentStyle]}>{children}</ScrollView>
  ) : (
    children
  );

  return (
    <LinearGradient colors={[colors.bg, colors.surface]} style={styles.root}>
      <SafeAreaView style={styles.safe}>
        <StatusBar barStyle="light-content" />
        {content}
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  safe: { flex: 1 },
  content: { padding: 18, paddingBottom: 28 },
});
