import { Platform, StyleSheet, Text, View } from 'react-native';
import type { ComponentType } from 'react';

// Web preview cannot draw native maps, so it shows a note. On a phone it loads the real screen.
let Real: ComponentType<Record<string, unknown>> | null = null;
if (Platform.OS !== 'web') Real = require('./MapScreenNative').default;

export default function MapScreen(props: Record<string, unknown>) {
  if (Real) return <Real {...props} />;
  return (
    <View style={styles.box}>
      <Text style={styles.text}>Bản đồ chỉ chạy trên điện thoại (Expo Go).</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: '#f5f5f7' },
  text: { color: '#6e6e73', textAlign: 'center' },
});
