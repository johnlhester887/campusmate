import { Stack } from "expo-router";

export default function Layout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      {/* Login and Signup */}
      <Stack.Screen name="login" />
      <Stack.Screen name="signup" />

      {/* After login → dashboard (index.jsx) */}
      <Stack.Screen name="index" />

      {/* Other feature pages */}
      <Stack.Screen name="HomeScreen" />
      <Stack.Screen name="announcement" />
      <Stack.Screen name="assignment" />
      <Stack.Screen name="schedule" />
      <Stack.Screen name="peers" />
      <Stack.Screen name="id" />
    </Stack>
  );
}
