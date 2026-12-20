import { StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';

interface RatingChartProps {
  counts: number[];
}

// 5-row horizontal bar chart for 1-star..5-star rating counts
export default function RatingChart({ counts }: RatingChartProps) {
  const max = Math.max(...counts, 1);

  return (
    <View style={styles.wrap}>
      {[5, 4, 3, 2, 1].map((star) => {
        const n = counts[star - 1] ?? 0;
        return (
          <View key={star} style={styles.row}>
            <Text style={styles.label}>{star}★</Text>
            <View style={styles.track}>
              <View style={[styles.bar, { width: `${(n / max) * 100}%` }]} />
            </View>
            <Text style={styles.count}>{n}</Text>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: space.sm, padding: space.md, borderRadius: radius.card, backgroundColor: colors.card },
  row: { flexDirection: 'row', alignItems: 'center', gap: space.sm },
  label: { width: 28, fontWeight: '600', color: colors.ink },
  track: { flex: 1, height: 10, borderRadius: radius.pill, backgroundColor: '#e8e8ed', overflow: 'hidden' },
  bar: { height: '100%', borderRadius: radius.pill, backgroundColor: colors.star },
  count: { width: 28, textAlign: 'right', color: colors.mute },
});
