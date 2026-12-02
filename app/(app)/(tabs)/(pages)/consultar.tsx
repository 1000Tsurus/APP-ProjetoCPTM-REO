import Ionicons from '@expo/vector-icons/Ionicons';
import { type Href, useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EDGES_BELOW_STRIP } from '@/components/StatusStrip';
import { TagSearchField } from '@/components/batch/TagSearchField';
import { PageHeading, Panel } from '@/components/ui';
import { COLOR, FONT_CODE, FONT_SIZE, MIN_TOUCH, PAGE_WIDTH, SPACE } from '@/constants/theme';
import { useSession } from '@/contexts/SessionContext';
import { listIncomplete, type IncompleteEntry } from '@/data/incomplete';
import { isValidTag, normalizeTag } from '@/data/tag';

/** Consultar: busca a tag (digitada, lida ou sugerida) e lista os cadastros ainda sem plaqueta. */
export default function ConsultScreen() {
  const router = useRouter();
  const { user } = useSession();
  const userId = user?.id;
  const [incomplete, setIncomplete] = useState<IncompleteEntry[]>([]);
  const [open, setOpen] = useState(false);

  // A lista muda fora desta tela (cadastro no lote, plaqueta salva): relê ao voltar o foco.
  useFocusEffect(
    useCallback(() => {
      if (!userId) return;
      let alive = true;
      listIncomplete(userId)
        .then((list) => {
          if (alive) setIncomplete(list);
        })
        .catch(() => undefined);
      return () => {
        alive = false;
      };
    }, [userId]),
  );

  function openSleeper(raw: string) {
    const tag = normalizeTag(raw);
    if (!isValidTag(tag)) return 'Confira a tag digitada ou escolha um resultado da busca pela ata.';
    router.push(`/dormente/${encodeURIComponent(tag)}` as Href);
  }

  return (
    <SafeAreaView edges={EDGES_BELOW_STRIP} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <PageHeading title="Consultar dormente" description="Para buscar pela ata, digite o número e escolha um resultado." />
        <Panel>
          <TagSearchField onRead={openSleeper} submitLabel="Consultar tag" />
        </Panel>
        {incomplete.length > 0 ? (
          <Panel style={styles.panel}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded: open }}
              onPress={() => setOpen((v) => !v)}
              style={styles.header}
            >
              <Text style={styles.headerText}>Cadastros sem plaqueta ({incomplete.length})</Text>
              <Ionicons name={open ? 'chevron-up' : 'chevron-down'} size={20} color={COLOR.textDim} />
            </Pressable>
            {open
              ? incomplete.map((e) => (
                  <Pressable
                    key={e.tag}
                    accessibilityRole="button"
                    onPress={() => router.push(`/plaqueta/${encodeURIComponent(e.tag)}` as Href)}
                    style={styles.item}
                  >
                    <Text style={[styles.tag, { fontFamily: FONT_CODE }]}>{e.tag}</Text>
                    <Ionicons name="chevron-forward" size={20} color={COLOR.textDim} />
                  </Pressable>
                ))
              : null}
          </Panel>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLOR.bg },
  content: { width: '100%', maxWidth: PAGE_WIDTH, alignSelf: 'center', padding: SPACE.lg, gap: SPACE.lg },
  panel: { gap: SPACE.xs },
  header: { minHeight: MIN_TOUCH, flexDirection: 'row', alignItems: 'center', gap: SPACE.sm },
  headerText: { flex: 1, fontSize: FONT_SIZE.base, fontWeight: '700', color: COLOR.text },
  item: {
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: SPACE.sm,
    paddingVertical: SPACE.sm,
    borderTopWidth: 1,
    borderTopColor: COLOR.line,
  },
  tag: { flex: 1, fontSize: FONT_SIZE.base, color: COLOR.text },
});
