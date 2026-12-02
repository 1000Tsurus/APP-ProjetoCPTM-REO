import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { COLOR, FONT_SIZE, MIN_TOUCH, PAGE_WIDTH, RADIUS, SPACE } from '@/constants/theme';
import { useReader } from '@/contexts/ReaderContext';
import { useReaderStatus } from '@/contexts/useReaderStatus';
import { useSession } from '@/contexts/SessionContext';
import { syncStatusText } from '@/data/status-text';
import { useSync } from '@/data/use-sync';

/** Bordas da tela abaixo da faixa: o recuo do topo já foi consumido pela faixa. */
export const EDGES_BELOW_STRIP: ('left' | 'right' | 'bottom')[] = ['left', 'right', 'bottom'];

const TONE = {
  ok: { bg: COLOR.greenTint, fg: COLOR.green },
  warn: { bg: COLOR.amberTint, fg: COLOR.amber },
  error: { bg: COLOR.redTint, fg: COLOR.red },
} as const;

/** Status do leitor e dos registros, com acesso à reconexão e à fila. */
export function StatusStrip() {
  const router = useRouter();
  const reader = useReader();
  const { offline } = useSession();
  const { pending, rejected, syncing, lastOkAt } = useSync();
  const { status: readerStatus, text: readerText } = useReaderStatus();

  const sync = syncStatusText({ pending, rejected, offline, syncing, lastOkAt, now: new Date() });
  const tone = TONE[sync.tone];
  const readerLabel = readerText.replace(/^[●○] /, '');
  const readerColor = readerStatus === 'disconnected' ? COLOR.amber : COLOR.textDim;

  return (
    <View style={styles.strip}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Leitor de tags, ${readerLabel}`}
        accessibilityHint="Tenta reconectar o leitor"
        onPress={() => void reader.reconnect()}
        style={[styles.item, styles.reader]}
      >
        <Ionicons name="scan-outline" size={19} color={readerColor} />
        <Text style={[styles.text, { color: readerColor }]}>Leitor: {readerLabel.toLocaleLowerCase('pt-BR')}</Text>
      </Pressable>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Fila de envio, ${sync.text}`}
        onPress={() => router.push('/fila')}
        style={[styles.item, { backgroundColor: tone.bg }]}
      >
        <Ionicons name="cloud-upload-outline" size={19} color={tone.fg} />
        <Text style={[styles.text, { color: tone.fg }]}>{sync.text}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: PAGE_WIDTH,
    alignSelf: 'center',
    gap: SPACE.sm,
    paddingHorizontal: SPACE.lg,
    paddingVertical: SPACE.sm,
    backgroundColor: COLOR.panel,
  },
  item: {
    flex: 1,
    minHeight: MIN_TOUCH,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.sm,
    paddingHorizontal: SPACE.sm,
    paddingVertical: SPACE.sm,
    borderRadius: RADIUS.field,
  },
  reader: { backgroundColor: COLOR.panelAlt, borderWidth: 1, borderColor: COLOR.line },
  text: { flex: 1, fontSize: FONT_SIZE.caption, fontWeight: '600' },
});
