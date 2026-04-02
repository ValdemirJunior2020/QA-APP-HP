import React, { useEffect } from "react";
import { Alert, Pressable, StyleSheet, Text, View } from "react-native";
import ConfettiCannon from "react-native-confetti-cannon";
import { Card } from "../components/Card";
import { QuestionOption } from "../components/QuestionOption";
import { Screen } from "../components/Screen";
import { colors, badges } from "../constants/theme";
import { useQuizEngine } from "../hooks/useQuizEngine";
import { useAuth } from "../context/AuthContext";

export function QuizPlayerScreen({ route, navigation }: any) {
  const category = route.params?.category as string | undefined;
  const { current, currentIndex, questions, selected, submitAnswer, next, isLast, scorePercent, correctCount } = useQuizEngine(category);
  const { user, updateProgress } = useAuth();

  const reveal = selected !== null;
  const passed = scorePercent >= 90;

  useEffect(() => {
    if (isLast && selected !== null) {
      (async () => {
        const newPoints = (user?.points ?? 0) + correctCount * 10;
        const nextBadges = badges.filter((badge) => newPoints >= badge.requiredPoints).map((badge) => badge.id);
        const today = new Date().toISOString();
        const nextUser = {
          ...(user!),
          points: newPoints,
          streak: (user?.streak ?? 0) + 1,
          badges: nextBadges as any,
          lastQuizDate: today,
          quizHistory: [
            {
              quizId: `${category || "general"}-${today}`,
              category: category || "General",
              scorePercent,
              passed,
              completedAt: today,
            },
            ...(user?.quizHistory ?? []),
          ].slice(0, 25),
        };
        await updateProgress(nextUser);
      })();
    }
  }, [isLast, selected]);

  function finishQuiz() {
    Alert.alert("Quiz complete", `Score: ${scorePercent}%`);
    navigation.goBack();
  }

  if (!current) {
    return (
      <Screen>
        <Text style={styles.title}>No questions found</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      {passed && isLast && reveal && <ConfettiCannon count={120} origin={{ x: 180, y: 0 }} fadeOut />}
      <Text style={styles.title}>{category || "Quiz Challenge"}</Text>
      <Text style={styles.meta}>Question {currentIndex + 1} of {questions.length}</Text>

      <Card>
        <Text style={styles.prompt}>{current.prompt}</Text>
      </Card>

      {current.options.map((option, index) => (
        <QuestionOption
          key={index}
          label={option}
          onPress={() => submitAnswer(index)}
          selected={selected === index}
          correct={index === current.correctIndex}
          reveal={reveal}
        />
      ))}

      {reveal && (
        <Card>
          <Text style={styles.feedbackTitle}>{selected === current.correctIndex ? "Correct" : "Needs review"}</Text>
          <Text style={styles.feedback}>{current.explanation}</Text>
          <Text style={styles.reference}>Matrix reference: {current.matrixReference}</Text>
        </Card>
      )}

      {reveal && (
        <Pressable style={styles.nextButton} onPress={isLast ? finishQuiz : next}>
          <Text style={styles.nextText}>{isLast ? `Finish • ${scorePercent}%` : "Next question"}</Text>
        </Pressable>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontSize: 28, fontWeight: "800" },
  meta: { color: colors.gold, marginTop: 6, marginBottom: 14, fontWeight: "700" },
  prompt: { color: colors.text, fontSize: 18, lineHeight: 25, fontWeight: "700" },
  feedbackTitle: { color: colors.text, fontSize: 18, fontWeight: "800", marginBottom: 8 },
  feedback: { color: colors.subtext, lineHeight: 20, marginBottom: 8 },
  reference: { color: colors.gold, fontWeight: "700", lineHeight: 20 },
  nextButton: {
    marginTop: 6,
    backgroundColor: colors.teal,
    paddingVertical: 15,
    alignItems: "center",
    borderRadius: 16,
  },
  nextText: { color: "#05242A", fontWeight: "900" },
});
