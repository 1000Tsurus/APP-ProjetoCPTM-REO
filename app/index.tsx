import { type Href, Redirect } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useRef, useState, type ComponentRef } from 'react';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BrandHeader, Button, Field, Label, PageHeading, Panel, PasswordInput } from '@/components/ui';
import { COLOR, FONT_SIZE, PAGE_WIDTH, RADIUS, SPACE } from '@/constants/theme';
import { useSession } from '@/contexts/SessionContext';
import { errorMessage } from '@/data/api/client';

/** Tela de login: matrícula ou e-mail + senha na API. Sem biometria nem "manter conectado". */
export default function LoginScreen() {
  const { user, ready, signIn } = useSession();
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);

  // Só mostra o formulário depois de restore(): um resultado tardio não pode apagar um login novo.
  if (!ready) {
    return (
      <View style={styles.loading} accessibilityLabel="Carregando">
        <ActivityIndicator color={COLOR.red} />
      </View>
    );
  }
  if (user) return <Redirect href={'/(app)/(tabs)/(pages)' as Href} />;

  const canSubmit = identifier.trim().length > 0 && password.length > 0 && !busy;

  async function submit() {
    if (!canSubmit) return;
    setBusy(true);
    setError('');
    try {
      await signIn(identifier, password);
    } catch (e) {
      // invalid_credentials / inactive_user trazem o detail da API; falha de rede cai na mensagem padrão.
      setError(errorMessage(e));
      setBusy(false);
    }
  }

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="light" />
      <ScrollView style={styles.flex} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        <SafeAreaView edges={['top', 'left', 'right']} style={styles.hero}>
          <View style={styles.brand}><BrandHeader onDark /></View>
        </SafeAreaView>
        <SafeAreaView edges={['bottom', 'left', 'right']} style={styles.body}>
          <Panel style={styles.form}>
            <PageHeading title="Entrar" />
            <Field
              label="Matrícula ou e-mail"
              value={identifier}
              onChangeText={setIdentifier}
              autoCapitalize="none"
              autoCorrect={false}
              autoComplete="username"
              returnKeyType="next"
              submitBehavior="submit"
              onSubmitEditing={() => passwordRef.current?.focus()}
            />
            <View style={styles.password}>
              <Label>Senha</Label>
              <PasswordInput
                ref={passwordRef}
                accessibilityLabel="Senha"
                value={password}
                onChangeText={setPassword}
                onSubmitEditing={submit}
                returnKeyType="go"
              />
            </View>
            {error ? (
              <Text accessibilityRole="alert" style={styles.error}>{error}</Text>
            ) : null}
            <Button title={busy ? 'Entrando…' : 'Entrar'} icon="log-in-outline" onPress={submit} disabled={!canSubmit} />
          </Panel>
          <View style={styles.help}>
            <Text accessibilityRole="header" style={styles.firstTitle}>Primeiro acesso?</Text>
            <Text style={styles.firstText}>Abra o convite enviado por e-mail pelo administrador e crie sua senha.</Text>
          </View>
        </SafeAreaView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1, backgroundColor: COLOR.bg },
  loading: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLOR.bg },
  scroll: { flexGrow: 1 },
  hero: { backgroundColor: COLOR.redDeep },
  brand: { width: '100%', maxWidth: PAGE_WIDTH, alignSelf: 'center', padding: SPACE.lg },
  body: { width: '100%', maxWidth: PAGE_WIDTH, alignSelf: 'center', padding: SPACE.lg, gap: SPACE.lg },
  form: { gap: SPACE.lg },
  password: { gap: SPACE.sm },
  error: { color: COLOR.red, backgroundColor: COLOR.redTint, fontSize: FONT_SIZE.small, padding: SPACE.md, borderRadius: RADIUS.field },
  help: { gap: SPACE.xs, paddingHorizontal: SPACE.sm },
  firstTitle: { fontSize: FONT_SIZE.base, fontWeight: '700', color: COLOR.text },
  firstText: { fontSize: FONT_SIZE.small, color: COLOR.textDim },
});
