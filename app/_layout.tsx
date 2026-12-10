import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RecentSearchesProvider } from '../src/storage/RecentSearchesContext';
import { useTheme } from '../src/theme';

const queryClient = new QueryClient();

export default function RootLayout() {
  const theme = useTheme();

  return (
    <QueryClientProvider client={queryClient}>
      <RecentSearchesProvider>
        <StatusBar style={theme.dark ? 'light' : 'light'} />
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: theme.colors.headerBackground },
            headerTintColor: theme.colors.headerText,
            headerTitleStyle: {
              color: theme.colors.headerText,
              fontFamily: theme.fontFamily,
              fontSize: theme.fontSizes.large,
            },
            headerBackTitle: 'Back',
            contentStyle: { backgroundColor: theme.colors.background },
          }}
        >
          <Stack.Screen name="index" options={{ title: 'Weather' }} />
          <Stack.Screen name="weather/[city]" options={{ title: '' }} />
          <Stack.Screen name="+not-found" options={{ title: 'Not Found' }} />
        </Stack>
      </RecentSearchesProvider>
    </QueryClientProvider>
  );
}