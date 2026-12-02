import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

import { COLOR, FONT_SIZE, MIN_TOUCH, RADIUS, SPACE } from '@/constants/theme';

type Props = {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'ghost' | 'subtle';
  small?: boolean;
  disabled?: boolean;
  icon?: ComponentProps<typeof Ionicons>['name'];
};

const VARIANTS = {
  primary: { bg: COLOR.red, fg: '#FFFFFF', border: COLOR.red },
  ghost: { bg: COLOR.panel, fg: COLOR.text, border: COLOR.control },
  subtle: { bg: COLOR.panelAlt, fg: COLOR.textDim, border: COLOR.control },
} as const;

export function Button({ title, onPress, variant = 'primary', small, disabled, icon }: Props) {
  const v = VARIANTS[variant];
  const foreground = disabled ? COLOR.textFaint : v.fg;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        { backgroundColor: v.bg, borderColor: v.border },
        small ? styles.small : null,
        disabled ? styles.disabled : pressed ? styles.pressed : null,
      ]}
    >
      {icon ? <Ionicons name={icon} size={22} color={foreground} aria-hidden /> : null}
      <Text style={[styles.text, { color: foreground }, small ? styles.textSmall : null]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACE.sm,
    paddingHorizontal: SPACE.lg,
    paddingVertical: SPACE.md,
    borderWidth: 1,
    borderRadius: RADIUS.field,
  },
  small: { paddingHorizontal: 12 },
  text: { flexShrink: 1, fontSize: FONT_SIZE.base, fontWeight: '700', textAlign: 'center' },
  textSmall: { fontSize: FONT_SIZE.small },
  disabled: { backgroundColor: COLOR.bg, borderColor: COLOR.line },
  pressed: { opacity: 0.85 },
});
