import Ionicons from '@expo/vector-icons/Ionicons';
import { type Href, useRouter } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EDGES_BELOW_STRIP } from '@/components/StatusStrip';
import { Button, PageHeading } from '@/components/ui';
import { COLOR, FONT_SIZE, PAGE_WIDTH, RADIUS, SPACE } from '@/constants/theme';
import { useSession } from '@/contexts/SessionContext';
import { canFieldWork } from '@/data/auth-store';

// Tarefas do lote, na ordem do Início; o path é a parte em português de /lote/<tarefa>.
const TASKS = [
  { path: 'receber', title: 'Receber dormentes', description: 'Dar entrada em um local', icon: 'download-outline' },
  { path: 'transferir', title: 'Transferir dormentes', description: 'Mudar de um local para outro', icon: 'swap-horizontal-outline' },
  { path: 'retirar', title: 'Retirar para a via', description: 'Registrar a saída usando a RM', icon: 'exit-outline' },
  { path: 'ocorrencia', title: 'Registrar ocorrência', description: 'Informar um dano ou outro problema', icon: 'warning-outline' },
] as const;

/** Início: quatro botões grandes de lote para quem trabalha em campo; supervisor só consulta. */
export default function HomeScreen() {
  const router = useRouter();
  const { user } = useSession();
  const { width, fontScale } = useWindowDimensions();
  const field = !!user && canFieldWork(user.role);
  const compact = width < 360 || fontScale >= 1.35;

  return (
    <SafeAreaView edges={EDGES_BELOW_STRIP} style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <PageHeading title="Início" description={field ? 'Escolha o que você precisa fazer.' : undefined} />
        {field ? (
          <View style={styles.tasks}>
            {TASKS.map((task) => (
              <Pressable
                key={task.path}
                accessibilityRole="button"
                accessibilityLabel={task.title}
                accessibilityHint={task.description}
                onPress={() => router.push(`/lote/${task.path}` as Href)}
                style={({ pressed }) => [styles.task, pressed && styles.pressed]}
              >
                <View style={[styles.icon, compact && styles.compactIcon]} aria-hidden>
                  <Ionicons name={task.icon} size={compact ? 21 : 25} color={COLOR.red} />
                </View>
                <View style={styles.taskText}>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <Text style={styles.description}>{task.description}</Text>
                </View>
                {!compact ? <Ionicons name="chevron-forward" size={22} color={COLOR.red} aria-hidden /> : null}
              </Pressable>
            ))}
          </View>
        ) : (
          <Button title="Consultar dormente" icon="search-outline" onPress={() => router.push('/consultar')} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLOR.bg },
  content: { width: '100%', maxWidth: PAGE_WIDTH, alignSelf: 'center', padding: SPACE.lg, gap: SPACE.lg },
  tasks: { gap: SPACE.md },
  task: {
    minHeight: 76,
    flexDirection: 'row',
    alignItems: 'center',
    gap: SPACE.md,
    padding: SPACE.md,
    backgroundColor: COLOR.panel,
    borderWidth: 1,
    borderColor: COLOR.line,
    borderRadius: RADIUS.panel,
  },
  pressed: { backgroundColor: COLOR.redTint, borderColor: COLOR.red },
  icon: { width: 48, height: 48, borderRadius: RADIUS.field, backgroundColor: COLOR.redTint, alignItems: 'center', justifyContent: 'center' },
  compactIcon: { width: 34, height: 34 },
  taskText: { flex: 1, gap: SPACE.xs },
  taskTitle: { fontSize: FONT_SIZE.section, fontWeight: '700', color: COLOR.text },
  description: { fontSize: FONT_SIZE.small, color: COLOR.textDim },
});
