import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { DataProvider } from '../context/DataContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

const customDarkTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: '#E66237',
    background: '#1a1a1a',
    card: '#1a1a1a',
    text: '#fff',
    border: '#2a2a2a',
    notification: '#E66237',
  },
};

export default function RootLayout() {
  return (
    <DataProvider>
      <ThemeProvider value={customDarkTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        </Stack>
        <StatusBar style="light" />
      </ThemeProvider>
    </DataProvider>
  );
}
