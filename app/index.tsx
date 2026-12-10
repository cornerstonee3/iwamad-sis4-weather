import { useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme, type Theme } from '../src/theme';
import RecentList from '../src/components/RecentList';

export default function SearchScreen() {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);
  const router = useRouter();

  const [city, setCity] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleChange = (text: string) => {
    setCity(text);
    if (error) setError(null);
  };

  const handleSearch = () => {
    const trimmed = city.trim();
    if (!trimmed) {
      setError('Please enter a city name');
      return;
    }
    setError(null);
    router.push(`/weather/${encodeURIComponent(trimmed)}`);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.form}>
        <Text style={styles.label}>City</Text>
        <View style={styles.row}>
          <TextInput
            style={[styles.input, error ? styles.inputError : null]}
            value={city}
            onChangeText={handleChange}
            onSubmitEditing={handleSearch}
            placeholder="Enter city name"
            placeholderTextColor={theme.colors.placeholder}
            returnKeyType="search"
            autoCapitalize="words"
            autoCorrect={false}
            accessibilityLabel="City name"
          />
          <Pressable
            onPress={handleSearch}
            accessibilityRole="button"
            accessibilityLabel="Search"
            style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
          >
            <Text style={styles.buttonText}>Search</Text>
          </Pressable>
        </View>
        {error ? (
          <Text style={styles.errorText} accessibilityRole="alert">
            {error}
          </Text>
        ) : null}
      </View>

      <RecentList />
    </KeyboardAvoidingView>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
      padding: theme.spacing.md,
    },
    form: {
      marginBottom: theme.spacing.lg,
    },
    label: {
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.body,
      fontWeight: '600',
      marginBottom: theme.spacing.sm,
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    input: {
      flex: 1,
      backgroundColor: theme.colors.inputBackground,
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.body,
      borderColor: theme.colors.border,
      borderWidth: 1,
      borderRadius: theme.radius,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm + theme.spacing.xs,
    },
    inputError: {
      borderColor: theme.colors.error,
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
    errorText: {
      color: theme.colors.error,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.small,
      marginTop: theme.spacing.sm,
    },
  });
}