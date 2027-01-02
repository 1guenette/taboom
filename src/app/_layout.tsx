import ProfileBar from '@/components/profile-bar';
import { Spacing, Surface } from '@/constants/theme';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StyleSheet, View } from 'react-native';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {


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
         <ProfileBar/>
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