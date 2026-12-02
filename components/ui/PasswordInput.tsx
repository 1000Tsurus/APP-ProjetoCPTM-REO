import { Ionicons } from '@expo/vector-icons';
import { useState, type ComponentRef, type Ref } from 'react';
import { Pressable, StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

import { COLOR, FONT_SIZE, MIN_TOUCH, SPACE } from '@/constants/theme';
import { fieldInputStyle } from './Field';

type Props = TextInputProps & { ref?: Ref<ComponentRef<typeof TextInput>> };

export function PasswordInput({ style, onFocus, onBlur, ref, ...rest }: Props) {
  const [visible, setVisible] = useState(false);
  const [focused, setFocused] = useState(false);
  const action = visible ? 'Ocultar senha' : 'Mostrar senha';
  return (
    <View style={styles.wrap}>
      <TextInput
        ref={ref}
        placeholderTextColor={COLOR.textFaint}
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="current-password"
        {...rest}
        secureTextEntry={!visible}
        onFocus={(e) => {
          setFocused(true);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setFocused(false);
          onBlur?.(e);
        }}
        style={[fieldInputStyle, focused ? styles.focused : null, style]}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={action}
        onPress={() => setVisible((v) => !v)}
        style={styles.eye}
      >
        <Ionicons name={visible ? 'eye-off-outline' : 'eye-outline'} size={22} color={COLOR.blue} aria-hidden />
        <Text style={styles.text}>{action}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: SPACE.xs },
  focused: { borderColor: COLOR.red },
  eye: {
    alignSelf: 'flex-start',
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.sm,
    paddingHorizontal: SPACE.sm,
    paddingVertical: SPACE.xs,
  },
  text: { flexShrink: 1, fontSize: FONT_SIZE.small, fontWeight: '600', color: COLOR.blue },
});
