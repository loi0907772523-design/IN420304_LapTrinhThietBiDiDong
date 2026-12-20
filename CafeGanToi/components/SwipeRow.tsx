import { useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { Animated, PanResponder, StyleSheet, Text, View } from 'react-native';
import { colors, radius, space } from '../theme';

const THRESHOLD = -90;

interface SwipeRowProps {
  onDelete: () => void;
  children: ReactNode;
}

// Swipe left past THRESHOLD to delete; otherwise spring back
export default function SwipeRow({ onDelete, children }: SwipeRowProps) {
  const [x] = useState(() => new Animated.Value(0));

  const pan = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, g) => Math.abs(g.dx) > 10 && Math.abs(g.dx) > Math.abs(g.dy),
        onPanResponderMove: (_, g) => {
          if (g.dx < 0) x.setValue(g.dx);
        },
        onPanResponderRelease: (_, g) => {
          if (g.dx < THRESHOLD) {
            Animated.timing(x, { toValue: -500, duration: 180, useNativeDriver: true }).start(() =>
              onDelete()
            );
          } else {
            Animated.spring(x, { toValue: 0, useNativeDriver: true }).start();
          }
        },
      }),
    [x, onDelete]
  );

  return (
    <View style={styles.wrap}>
      <View style={[StyleSheet.absoluteFill, styles.behind]}>
        <Text style={styles.deleteText}>Xóa</Text>
      </View>
      <Animated.View style={{ transform: [{ translateX: x }] }} {...pan.panHandlers}>
        {children}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: 'relative', borderRadius: radius.card, overflow: 'hidden' },
  behind: {
    backgroundColor: colors.accent,
    alignItems: 'flex-end',
    justifyContent: 'center',
    paddingRight: space.lg,
  },
  deleteText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
