import Ionicons from '@expo/vector-icons/Ionicons';
import type { MaterialTopTabBarProps } from 'expo-router/js-top-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLOR, FONT_SIZE, MIN_TOUCH, PAGE_WIDTH, RADIUS, SPACE } from '@/constants/theme';

type IconName = React.ComponentProps<typeof Ionicons>['name'];

// Ícone de cada aba; o rótulo vem do `title` definido no layout.
const ICONS: Record<string, IconName> = {
  index: 'home-outline',
  consultar: 'search-outline',
  perfil: 'person-outline',
};

/** Barra de abas de baixo (Início, Consultar, Perfil); aba ativa em vermelho. */
export function BottomNavigation({ state, descriptors, navigateToTab, insets }: MaterialTopTabBarProps) {
  return (
    <View style={[styles.container, { paddingBottom: Math.max(6, insets.bottom) }]}>
      <View accessibilityRole="tablist" accessibilityLabel="Navegação principal" style={styles.bar}>
        {state.routes.map((route, i) => {
          const selected = state.index === i;
          const label = descriptors[route.key]?.options.title ?? route.name;
          const color = selected ? COLOR.red : COLOR.textDim;
          return (
            <Pressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityLabel={label}
              accessibilityState={{ selected }}
              onPress={() => navigateToTab(route.key)}
              style={({ pressed }) => [styles.item, (selected || pressed) && styles.highlight]}
            >
              <Ionicons name={ICONS[route.name] ?? 'ellipse-outline'} size={24} color={color} />
              <Text style={[styles.label, { color }, selected && styles.selected]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { backgroundColor: COLOR.panel, borderTopWidth: 1, borderTopColor: COLOR.line },
  bar: { flexDirection: 'row', width: '100%', maxWidth: PAGE_WIDTH, alignSelf: 'center', gap: SPACE.xs, padding: SPACE.xs },
  item: {
    flex: 1,
    minHeight: MIN_TOUCH + 6,
    alignItems: 'center',
    justifyContent: 'center',
    gap: SPACE.xs,
    paddingHorizontal: SPACE.xs,
    paddingVertical: SPACE.sm,
    borderRadius: RADIUS.field,
  },
  highlight: { backgroundColor: COLOR.redTint },
  label: { fontSize: FONT_SIZE.small, fontWeight: '600', textAlign: 'center' },
  selected: { fontWeight: '700' },
});
