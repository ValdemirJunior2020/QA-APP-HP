import AsyncStorage from "@react-native-async-storage/async-storage";
import { UserProgress } from "../types";

const KEYS = {
  session: "hp_m_session",
  progress: "hp_m_progress",
};

export async function saveSession(email: string) {
  await AsyncStorage.setItem(KEYS.session, email);
}

export async function getSession() {
  return AsyncStorage.getItem(KEYS.session);
}

export async function clearSession() {
  await AsyncStorage.removeItem(KEYS.session);
}

export async function getProgress(): Promise<UserProgress | null> {
  const raw = await AsyncStorage.getItem(KEYS.progress);
  return raw ? JSON.parse(raw) : null;
}

export async function saveProgress(progress: UserProgress) {
  await AsyncStorage.setItem(KEYS.progress, JSON.stringify(progress));
}
