import * as React from 'react';
import { DarkTheme, DefaultTheme, Stack, ThemeProvider } from 'expo-router';
import { useColorScheme } from 'react-native';

import '../global.css';

const subscribeNoop = () => () => {};
const getServerScheme = () => null;
const getClientScheme = (): 'light' | 'dark' | null => {
  if (typeof window === 'undefined') return null;
  const requestedScheme = new URLSearchParams(window.location.search).get('colorScheme');
  return requestedScheme === 'dark' || requestedScheme === 'light' ? requestedScheme : null;
};

export default function WebRootLayout() {
  const systemColorScheme = useColorScheme();
  const overrideScheme = React.useSyncExternalStore(
    subscribeNoop,
    getClientScheme,
    getServerScheme
  );

  React.useEffect(() => {
    if (!document.title) {
      document.title = 'lvcn Preview';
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
