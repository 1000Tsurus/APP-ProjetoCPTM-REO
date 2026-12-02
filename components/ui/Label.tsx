import type { ReactNode } from 'react';
import { StyleSheet, Text } from 'react-native';

import { COLOR, FONT_SIZE } from '@/constants/theme';

export function Label({ children, color }: { children: ReactNode; color?: string }) {
  return <Text style={[styles.label, color ? { color } : null]}>{children}</Text>;
}

const styles = StyleSheet.create({
  label: { fontSize: FONT_SIZE.small, fontWeight: '600', color: COLOR.text },
});
