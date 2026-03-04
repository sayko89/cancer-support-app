import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ExperiencesProvider } from '../context/ExperiencesContext';
import { Colors } from '../constants/colors';

export default function RootLayout() {
  return (
    <ExperiencesProvider>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.primary },
          headerTintColor: '#FFFFFF',
          headerTitleStyle: { fontWeight: '700', fontSize: 17 },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="detail/[id]"
          options={{
            headerShown: true,
            title: 'Details',
            headerBackTitle: 'Back',
          }}
        />
      </Stack>
    </ExperiencesProvider>
  );
}
