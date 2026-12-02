import { useRef } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { EmptyState, PageHeading } from '@/components/ui';
import { COLOR, FONT_CODE, FONT_SIZE, PAGE_WIDTH, SPACE } from '@/constants/theme';
import { useReader } from '@/contexts/ReaderContext';
import type { BatchTask } from '@/data/batch';
import { isValidTag, normalizeTag } from '@/data/tag';
import { BatchFooter } from './BatchFooter';
import { READ_TONE, ReadCard } from './ReadCard';
import { TagSearchField } from './TagSearchField';
import { taskTitle } from './task-title';
import { useBatchRun } from './useBatchRun';

type Props = { task: BatchTask; userId: string; onDone: () => void };

/** Leitura contínua com a última etiqueta em destaque e a conclusão ao lado dos totais. */
export function BatchReading({ task, userId, onDone }: Props) {
  const reader = useReader();
  const run = useBatchRun(task, userId);
  // Com o leitor por teclado, o campo de texto passa pelo leitor: um só caminho para as duas rotas.
  // Sem `push` (Bluetooth) a tag digitada vai direto à sessão, como a inválida, que o leitor
  // descartaria em silêncio e precisa chegar à sessão para mostrar o cartão de erro.
  const submitTag = (tag: string) =>
    reader.push && isValidTag(normalizeTag(tag)) ? reader.push(tag) : run.handleTag(tag);
  const done = useRef(false);
  const listed = [...run.reads].reverse();

  function finish() {
    if (done.current) return;
    done.current = true;
    void run.finish().then(onDone);
  }

  return (
    <View style={styles.flex}>
      <FlatList
        style={styles.flex}
        contentContainerStyle={styles.list}
        keyboardShouldPersistTaps="handled"
        data={listed}
        keyExtractor={(r) => `${r.at}-${r.tag}`}
        ListHeaderComponent={(
          <View style={styles.top}>
            <PageHeading title="Ler etiquetas" description={taskTitle(task)} />
            {run.card ? (
              <ReadCard read={run.card} canUndo={run.undoOpen} undoNote={run.undoNote} onUndo={() => void run.undoCard()} />
            ) : (
              <>
                <Text style={styles.instruction}>Aproxime o leitor da etiqueta ou digite a tag abaixo.</Text>
                {run.undoNote ? <Text style={styles.note}>{run.undoNote}</Text> : null}
              </>
            )}
            <TagSearchField onRead={submitTag} submitLabel="Registrar tag digitada" autoFocus />
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.row}>
            <Text style={[styles.rowTag, { fontFamily: FONT_CODE }, item.undone ? styles.undone : null]}>
              {item.tag}
            </Text>
            <Text style={[styles.rowState, { color: READ_TONE[item.tone].fg }]}>
              {item.undone ? 'Desfeito' : READ_TONE[item.tone].label}
            </Text>
          </View>
        )}
        ListEmptyComponent={<EmptyState text="Nenhuma tag lida neste lote." />}
      />
      <BatchFooter counts={run.counts} onDone={finish} />
    </View>
  );
}

const styles = StyleSheet.create({
  note: { fontSize: FONT_SIZE.small, color: COLOR.amber },
  flex: { flex: 1 },
  instruction: { fontSize: FONT_SIZE.base, color: COLOR.textDim },
  top: { gap: SPACE.lg, paddingBottom: SPACE.sm },
  list: { width: '100%', maxWidth: PAGE_WIDTH, alignSelf: 'center', padding: SPACE.lg, gap: SPACE.sm },
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: SPACE.md,
    rowGap: SPACE.xs,
    paddingVertical: SPACE.sm,
    borderBottomWidth: 1,
    borderBottomColor: COLOR.line,
  },
  rowTag: { flexGrow: 1, flexShrink: 1, fontSize: FONT_SIZE.base, color: COLOR.text },
  rowState: { fontSize: FONT_SIZE.small, fontWeight: '600' },
  undone: { textDecorationLine: 'line-through', color: COLOR.textFaint },
});
