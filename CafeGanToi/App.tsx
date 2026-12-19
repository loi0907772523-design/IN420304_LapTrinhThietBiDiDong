import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import CafeCard from './components/CafeCard';
import type { Cafe } from './types';
import { colors, radius, space } from './theme';

const CAFES: Cafe[] = [
  { id: '1', name: 'Hoa Sen Coffee', address: '12 Đường Sen', rating: 4.6 },
  { id: '2', name: 'Góc Phố', address: '34 Đường Phố', rating: 4.2 },
  { id: '3', name: 'Mộc Cà Phê', address: '5 Hẻm Mộc', rating: 4.8 },
  { id: '4', name: 'Nắng Sớm', address: '78 Đường Nắng', rating: 4.4 },
];

export default function App() {
  const [likedIds, setLikedIds] = useState<string[]>([]);
  // Re-renders whenever the window size changes (rotate, resize)
  const { width } = useWindowDimensions();
  const wide = width >= 600;

  function toggleLike(id: string) {
    setLikedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Cà phê gần tôi</Text>
        <View style={styles.pill}>
          <Text style={styles.pillText}>♥ {likedIds.length}</Text>
        </View>
      </View>

      {/* One column on phones, two columns on wide screens */}
      <View style={styles.grid}>
        {CAFES.map((cafe) => (
          <CafeCard
            key={cafe.id}
            cafe={cafe}
            style={{ width: wide ? '48.5%' : '100%' }}
            liked={likedIds.includes(cafe.id)}
            onToggleLike={() => toggleLike(cafe.id)}
          />
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: space.lg, paddingTop: 64 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.lg,
  },
  title: { fontSize: 28, fontWeight: '700', color: colors.ink },
  pill: {
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderRadius: radius.pill,
    backgroundColor: colors.card,
  },
  pillText: { color: colors.accent, fontWeight: '600' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', gap: space.md },
});
