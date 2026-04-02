export type Question = {
  id: string;
  category: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  matrixReference: string;
  sourceType: string;
  difficulty: "easy" | "medium" | "hard";
  points: number;
};

export type QuizCategory = {
  id: string;
  title: string;
  description: string;
  questionCount: number;
  icon: string;
};

export type BadgeLevel = "bronze" | "silver" | "gold";

export type Badge = {
  id: BadgeLevel;
  name: string;
  requiredPoints: number;
  color: string;
};

export type UserProgress = {
  email: string;
  fullName: string;
  callCenter: string;
  agentId: string;
  points: number;
  streak: number;
  lastQuizDate?: string;
  badges: BadgeLevel[];
  quizHistory: {
    quizId: string;
    category: string;
    scorePercent: number;
    passed: boolean;
    completedAt: string;
  }[];
};
