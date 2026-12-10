// Part C – the list under the search.
// Tap = search again, long-press = remove.
import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { useRecentSearches } from '../storage/RecentSearchesContext';
import { useTheme } from '../theme';

export function RecentList() {
  const { recent, remove } = useRecentSearches();
  const theme = useTheme();

  if (recent.length === 0) return null;

  return (
    <View style={{ marginTop: theme.spacing.lg }}>
      <Text
        style={{
          color: theme.colors.text,
          fontSize: theme.fontSizes.large,
          fontFamily: theme.fontFamily,
          fontWeight: '600',
        }}
      >
        Recent searches
      </Text>
      <Text
        style={{
          color: theme.colors.textSecondary,
          fontSize: theme.fontSizes.small,
          fontFamily: theme.fontFamily,
          marginBottom: theme.spacing.sm,
        }}
      >
        Tap a city to search again, long-press to remove it.
      </Text>

      {recent.map((city) => (
        <Pressable
          key={city}
          onPress={() => router.push({ pathname: '/weather/[city]', params: { city } })}
          onLongPress={() => remove(city)}
          accessibilityRole="button"
          accessibilityHint="Long-press to remove"
          style={({ pressed }) => ({
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderWidth: 1,
            borderRadius: theme.radius,
            padding: theme.spacing.md,
            marginBottom: theme.spacing.sm,
            opacity: pressed ? 0.7 : 1,
          })}
        >
          <Text
            style={{
              color: theme.colors.text,
              fontSize: theme.fontSizes.body,
              fontFamily: theme.fontFamily,
            }}
          >
            {city}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

export default RecentList;
