import { type Href, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ReaderSettings } from '@/components/ReaderSettings';
import { EDGES_BELOW_STRIP } from '@/components/StatusStrip';

import { Badge, Button, Label, PageHeading, Panel, SectionTitle } from '@/components/ui';
import { COLOR, FONT_CODE, FONT_SIZE, PAGE_WIDTH, SPACE } from '@/constants/theme';
import { useSession } from '@/contexts/SessionContext';
import { label, ROLE_LABEL } from '@/data/labels';
import { useSync } from '@/data/use-sync';

/** Perfil: dados do usuário, leitor, situação da fila, sincronização manual e saída. */
export default function ProfileScreen() {
  const router = useRouter();
  const { user, signOut } = useSession();
  const { pending, rejected, syncing, syncNow } = useSync();

  return (
    <SafeAreaView edges={EDGES_BELOW_STRIP} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <PageHeading title="Meu perfil" />
        <Panel style={styles.panel}>
          <Text accessibilityRole="header" style={styles.name}>{user?.name}</Text>
          <Label>Matrícula</Label>
          <Text style={[styles.text, { fontFamily: FONT_CODE }]}>{user?.registration}</Text>
          {user ? <Badge text={label(ROLE_LABEL, user.role)} tone="info" /> : null}
        </Panel>

        <ReaderSettings />

        <Panel style={styles.panel}>
          <SectionTitle icon="cloud-upload-outline" title="Fila de envio" />
          <Text style={styles.text}>Aguardando envio: {pending}</Text>
          <Text style={styles.text}>Rejeitados: {rejected}</Text>
          <Button title="Ver fila de envio" variant="ghost" icon="list-outline" onPress={() => router.push('/fila' as Href)} />
          <Button
            title={syncing ? 'Enviando…' : 'Enviar pendências agora'}
            icon="sync-outline"
            disabled={syncing}
            onPress={() => void syncNow()}
          />
        </Panel>

        <Button title="Sair da conta" variant="ghost" icon="log-out-outline" onPress={() => void signOut()} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLOR.bg },
  content: { width: '100%', maxWidth: PAGE_WIDTH, alignSelf: 'center', padding: SPACE.lg, gap: SPACE.lg },
  panel: { gap: SPACE.sm },
  name: { fontSize: FONT_SIZE.section, fontWeight: '700', color: COLOR.text },
  text: { fontSize: FONT_SIZE.base, color: COLOR.text },
});
