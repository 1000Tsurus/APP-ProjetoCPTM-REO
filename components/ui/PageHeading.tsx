import { StyleSheet, Text, View } from 'react-native';

import { COLOR, FONT_SIZE, SPACE } from '@/constants/theme';

export function PageHeading({ title, description }: { title: string; description?: string }) {
  return (
    <View style={styles.heading}>
      <Text accessibilityRole="header" style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  heading: { gap: SPACE.xs },
  title: { fontSize: FONT_SIZE.title, fontWeight: '700', color: COLOR.text },
  description: { fontSize: FONT_SIZE.small, color: COLOR.textDim },
});
