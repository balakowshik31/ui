import * as React from 'react';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

import '../global.css';

export default function WebRootLayout() {
  const systemColorScheme = useColorScheme();
  const [overrideScheme, setOverrideScheme] = React.useState<'light' | 'dark' | null>(null);

  React.useEffect(() => {
    if (!document.title) {
      document.title = 'lvcn Preview';
    }
    const requestedScheme = new URLSearchParams(window.location.search).get('colorScheme');
    if (requestedScheme === 'dark' || requestedScheme === 'light') {
      setOverrideScheme(requestedScheme);
    }
  }, []);

  const colorScheme = overrideScheme ?? systemColorScheme;

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="present" />
        <Stack.Screen name="customizer-preview" />
      </Stack>
    </ThemeProvider>
  );
}
