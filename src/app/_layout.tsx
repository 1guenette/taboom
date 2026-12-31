import { Spacing, Surface } from '@/constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const score = 0;

  // useEffect(() => {
  //   // Hide the splash once the layout has mounted
  //   SplashScreen.hideAsync();
  // }, []);

  return (
    // <Suspense fallback={null}>

        <View style={styles.root}>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="game" options={{ presentation: 'card' }} />
            <Stack.Screen name="levels/[id]" options={{ presentation: 'card' }} />
          </Stack>
          <View
            pointerEvents="none"
            style={[
              styles.hudContainer,
              {
                top: Platform.OS === 'web' ? Spacing.three : insets.top + Spacing.two,
                right: Platform.OS === 'web' ? Spacing.three : insets.right + Spacing.two,
              },
            ]}>
            <View style={[styles.scoreBadge, styles.iconBadgeRow]}>
              <Ionicons name="diamond-outline" size={20} color="gold" />
              <Text style={styles.scoreText}>Score: {score}</Text>
            </View>
            <View style={[styles.scoreBadge, styles.iconBadgeRow]}>
              <Ionicons name="heart" size={20} color="red" />
              <Text style={[styles.scoreText, styles.iconBadgeText]}>{score}</Text>
            </View>
          </View>
        </View>
    // </Suspense>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
  },
  hudContainer: {
    position: 'absolute',
    zIndex: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.two,
  },
  scoreBadge: {
    paddingHorizontal: Spacing.three,
    paddingVertical: Spacing.two,
    borderRadius: 999,
    backgroundColor: Surface.element,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: Surface.border,
  },
  scoreText: {
    color: Surface.text,
    fontSize: 14,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  iconBadgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.one,
  },
  iconBadgeText: {
    fontSize: 20,
    lineHeight: 20,
  },
});