import React from "react";
import { NavigationContainer, DarkTheme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { House, LibraryBig, Trophy, UserRound, CircleHelp } from "lucide-react-native";
import { LoginScreen } from "../screens/LoginScreen";
import { HomeScreen } from "../screens/HomeScreen";
import { QuizzesScreen } from "../screens/QuizzesScreen";
import { QuizPlayerScreen } from "../screens/QuizPlayerScreen";
import { LibraryScreen } from "../screens/LibraryScreen";
import { LeaderboardScreen } from "../screens/LeaderboardScreen";
import { ProfileScreen } from "../screens/ProfileScreen";
import { useAuth } from "../context/AuthContext";
import { colors } from "../constants/theme";

const Root = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarActiveTintColor: colors.gold,
        tabBarInactiveTintColor: colors.subtext,
      }}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarIcon: ({ color }) => <House size={20} color={color} /> }} />
      <Tab.Screen name="Quizzes" component={QuizzesScreen} options={{ tabBarIcon: ({ color }) => <CircleHelp size={20} color={color} /> }} />
      <Tab.Screen name="Library" component={LibraryScreen} options={{ tabBarIcon: ({ color }) => <LibraryBig size={20} color={color} /> }} />
      <Tab.Screen name="Leaderboard" component={LeaderboardScreen} options={{ tabBarIcon: ({ color }) => <Trophy size={20} color={color} /> }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarIcon: ({ color }) => <UserRound size={20} color={color} /> }} />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  const { user } = useAuth();

  return (
    <NavigationContainer theme={{ ...DarkTheme, colors: { ...DarkTheme.colors, background: colors.bg, card: colors.surface } }}>
      <Root.Navigator screenOptions={{ headerShown: false }}>
        {!user ? (
          <Root.Screen name="Login" component={LoginScreen} />
        ) : (
          <>
            <Root.Screen name="Main" component={MainTabs} />
            <Root.Screen name="QuizPlayer" component={QuizPlayerScreen} />
          </>
        )}
      </Root.Navigator>
    </NavigationContainer>
  );
}
