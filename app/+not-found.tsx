import { useMemo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Link, Stack } from 'expo-router';
import { useTheme, type Theme } from '../src/theme';

export default function NotFoundScreen() {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <>
      <Stack.Screen options={{ title: 'Not Found' }} />
      <View style={styles.container}>
        <Text style={styles.code}>404</Text>
        <Text style={styles.title}>Page not found</Text>
        <Text style={styles.message}>
          The screen you are looking for does not exist.
        </Text>
        <Link href="/" replace style={styles.link} accessibilityRole="link">
          Go to home screen
        </Link>
      </View>
    </>
  );
}

function createStyles(theme: Theme) {
  return StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      padding: theme.spacing.lg,
      gap: theme.spacing.md,
      backgroundColor: theme.colors.background,
    },
    code: {
      color: theme.colors.primary,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.hero,
      fontWeight: '700',
    },
    title: {
      color: theme.colors.text,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.title,
      fontWeight: '700',
      textAlign: 'center',
    },
    message: {
      color: theme.colors.textSecondary,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.body,
      textAlign: 'center',
    },
    link: {
      marginTop: theme.spacing.sm,
      paddingVertical: theme.spacing.sm,
      color: theme.colors.primary,
      fontFamily: theme.fontFamily,
      fontSize: theme.fontSizes.body,
      fontWeight: '700',
      textDecorationLine: 'underline',
    },
  });
}