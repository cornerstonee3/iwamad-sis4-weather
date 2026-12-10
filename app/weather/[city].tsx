import { useEffect, useMemo } from 'react';
import {
  ActivityIndicator,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { useCityWeather } from '../../src/api/useWeather';
import { useRecentSearches } from '../../src/storage/RecentSearchesContext';
import { useTheme, type Theme } from '../../src/theme';

export default function WeatherScreen() {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const router = useRouter();

  const { city } = useLocalSearchParams<{ city: string }>();
  const cityParam = typeof city === 'string' ? city : '';

  const { data, error, isPending, isError, isRefetching, refetch } =
    useCityWeather(cityParam);
  const { add } = useRecentSearches();

  useEffect(() => {
    if (data) add(data.city.name);
  }, [data]);

  const goHome = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/');
    }
  };

  const title = data ? data.city.name : cityParam;

  let content: React.ReactNode;

  if (isPending) {
    content = (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
        <Text style={styles.message}>Loading weather</Text>
      </View>
    );
  } else if (error?.message === 'City not found') {
    content = (
      <View style={styles.center}>
        <Text style={styles.message}>City not found</Text>
        <Pressable
          onPress={goHome}
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Back to search</Text>
        </Pressable>
      </View>
    );
  } else if (isError) {
    content = (
      <View style={styles.center}>
        <Text style={styles.message}>Could not load the weather</Text>
        <Pressable
          onPress={() => refetch()}
          accessibilityRole="button"
          style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        >
          <Text style={styles.buttonText}>Retry</Text>
        </Pressable>
      </View>
    );
  } else if (data) {
    content = (
      <View style={styles.card}>
        <Text style={styles.cityName}>
          {data.city.name}
          {data.city.country ? `, ${data.city.country}` : ''}
        </Text>
        <Text style={styles.temperature}>{data.current.temperature}°C</Text>
        <Text style={styles.description}>{data.current.description}</Text>
        <View style={styles.divider} />
        <View style={styles.row}>
          <Text style={styles.label}>Humidity</Text>
          <Text style={styles.value}>{data.current.humidity}%</Text>
        </View>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title, headerBackTitle: 'Back' }} />
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => {
                refetch();
            }}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
            progressBackgroundColor={theme.colors.surface}
          />
        }
      >
        {content}
      </ScrollView>
    </>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    content: {
      flexGrow: 1,
      padding: theme.spacing.md,
    },
    center: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      gap: theme.spacing.md,
    },
    message: {
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.large,
      textAlign: 'center',
    },
    button: {
      backgroundColor: theme.colors.primary,
      borderRadius: theme.radius,
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.sm + theme.spacing.xs,
    },
    buttonPressed: {
      opacity: 0.8,
    },
    buttonText: {
      color: theme.colors.onPrimary,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.body,
      fontWeight: '700',
    },
    card: {
      backgroundColor: theme.colors.surface,
      borderColor: theme.colors.border,
      borderWidth: 1,
      borderRadius: theme.radius,
      padding: theme.spacing.lg,
      alignItems: 'center',
    },
    cityName: {
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.title,
      fontWeight: '700',
      textAlign: 'center',
    },
    temperature: {
      color: theme.colors.primary,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.hero,
      fontWeight: '300',
      marginVertical: theme.spacing.sm,
    },
    description: {
      color: theme.colors.textSecondary,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.large,
      textAlign: 'center',
    },
    divider: {
      alignSelf: 'stretch',
      height: StyleSheet.hairlineWidth,
      backgroundColor: theme.colors.border,
      marginVertical: theme.spacing.md,
    },
    row: {
      alignSelf: 'stretch',
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    label: {
      color: theme.colors.textSecondary,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.body,
    },
    value: {
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.body,
      fontWeight: '700',
    },
  });
}