import { useMemo, useState } from "react";
import allQuestions from "../data/questions.json";
import { Question } from "../types";

export function useQuizEngine(category?: string) {
  const questions = useMemo<Question[]>(() => {
    const filtered = category ? (allQuestions as Question[]).filter((q) => q.category === category) : (allQuestions as Question[]);
    return filtered.slice(0, 10);
  }, [category]);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);

  const current = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  function submitAnswer(index: number) {
    if (selected !== null) return;
    setSelected(index);
    setAnswers((prev) => [...prev, index]);
    if (index === current.correctIndex) {
      setCorrectCount((prev) => prev + 1);
    }
  }

  function next() {
    if (selected === null) return;
    if (!isLast) {
      setCurrentIndex((prev) => prev + 1);
      setSelected(null);
    }
  }

  const scorePercent = questions.length ? Math.round((correctCount / questions.length) * 100) : 0;

  return {
    questions,
    current,
    currentIndex,
    selected,
    correctCount,
    submitAnswer,
    next,
    isLast,
    scorePercent,
  };
}
