import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';
import type { Cafe } from '../types';
import { colors, radius, space } from '../theme';

interface CafeCardProps {
  cafe: Cafe;
  liked: boolean;
  onToggleLike: () => void;
  style?: StyleProp<ViewStyle>;
}

// Row layout: avatar | info (grows) | heart
export default function CafeCard({ cafe, liked, onToggleLike, style }: CafeCardProps) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{cafe.name[0]}</Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>{cafe.name}</Text>
        <Text style={styles.address} numberOfLines={1}>{cafe.address}</Text>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>★ {cafe.rating}</Text>
        </View>
      </View>

      <Pressable onPress={onToggleLike} hitSlop={12}>
        <Text style={[styles.heart, !liked && styles.heartOff]}>{liked ? '♥' : '♡'}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    padding: space.md,
    borderRadius: radius.card,
    backgroundColor: colors.card,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.brand,
  },
  avatarText: { color: '#fff', fontSize: 24, fontWeight: '700' },
  info: { flex: 1, gap: 2 },
  name: { fontSize: 18, fontWeight: '600', color: colors.ink },
  address: { color: colors.mute },
  badge: {
    alignSelf: 'flex-start',
    marginTop: 4,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: radius.pill,
    backgroundColor: '#fff4e0',
  },
  badgeText: { color: colors.star, fontWeight: '600', fontSize: 13 },
  heart: { fontSize: 28, color: colors.accent },
  heartOff: { color: colors.mute },
});
