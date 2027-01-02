import { Spacing, Surface } from '@/constants/theme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { createContext, useState } from 'react';
import { Platform, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProfileBar() {
    const insets = useSafeAreaInsets();
    
    const ProfileContext = createContext({});
    const [coins, setCoins] = useState(0);
    const [health, setHealth] = useState(0);
    return (
    
    <ProfileContext value={{coins: coins, health: health }}>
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
            <Text style={styles.scoreText}>Score: {coins}</Text>
        </View>
        <View style={[styles.scoreBadge, styles.iconBadgeRow]}>
            <Ionicons name="heart" size={20} color="red" />
            <Text style={[styles.scoreText, styles.iconBadgeText]}>{health}</Text>
        </View>
    </View>
    </ProfileContext>
    )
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