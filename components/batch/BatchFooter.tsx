import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui';
import { COLOR, FONT_SIZE, PAGE_WIDTH, SPACE } from '@/constants/theme';

type Counts = { read: number; sent: number; queued: number; rejected: number };

/** Rodapé fixo com os totais do lote. */
export function BatchFooter({ counts, onDone }: { counts: Counts; onDone: () => void }) {
  const rejected = counts.rejected > 0 ? ` · ${counts.rejected} rejeitados` : '';
  return (
    <View style={styles.footer}>
      <View style={styles.content}>
        <Text style={styles.text}>{`${counts.read} lidos · ${counts.sent} enviados · ${counts.queued} na fila${rejected}`}</Text>
        <Button title="Concluir lote" icon="checkmark" onPress={onDone} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: { backgroundColor: COLOR.panel, borderTopWidth: 1, borderTopColor: COLOR.line },
  content: { width: '100%', maxWidth: PAGE_WIDTH, alignSelf: 'center', gap: SPACE.sm, padding: SPACE.md },
  text: { fontSize: FONT_SIZE.small, fontWeight: '600', color: COLOR.text, textAlign: 'center' },
});
