import { useEffect, useRef, useState, type ComponentRef } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Banner, Button, Field } from '@/components/ui';
import { COLOR, FONT_CODE, FONT_SIZE, MIN_TOUCH, RADIUS, SPACE } from '@/constants/theme';
import type { SleeperRead } from '@/data/api/types';
import { speciesLabel } from '@/data/labels';
import { searchSleepers } from '@/data/manual-search';

const MIN_QUERY = 4;

type Props = { onRead: (tag: string) => void | string; submitLabel: string; autoFocus?: boolean };

/** Rota manual: busca por tag/ata com sugestões (a partir de 4 caracteres); Enter lê o texto como está. */
export function TagSearchField({ onRead, submitLabel, autoFocus }: Props) {
  const [text, setText] = useState('');
  const [items, setItems] = useState<SleeperRead[]>([]);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const focusTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (focusTimer.current) clearTimeout(focusTimer.current);
  }, []);

  useEffect(() => {
    const q = text.trim();
    if (q.length < MIN_QUERY) {
      setItems([]);
      return;
    }
    let alive = true;
    // Espera o operador parar de digitar antes de consultar.
    const timer = setTimeout(() => {
      searchSleepers(q)
        .then((r) => {
          if (alive) setItems(r.items);
        })
        .catch(() => {
          if (alive) setItems([]);
        });
    }, 300);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [text]);

  function submit(tag: string) {
    if (!tag.trim()) return;
    const problem = onRead(tag);
    if (problem) {
      setError(problem);
      return;
    }
    setError(null);
    setText('');
    setItems([]);
    // Devolve o foco: o operador segue lendo/digitando sem tocar no campo.
    focusTimer.current = setTimeout(() => inputRef.current?.focus(), 0);
  }

  return (
    <View style={styles.wrap}>
      <Field
        ref={inputRef}
        label="Tag ou número da ata"
        mono
        value={text}
        onChangeText={(value) => {
          setText(value);
          setError(null);
        }}
        onSubmitEditing={() => submit(text)}
        submitBehavior="submit"
        autoCapitalize="characters"
        autoCorrect={false}
        returnKeyType="done"
        autoFocus={autoFocus}
      />
      {items.map((s) => (
        <Pressable key={s.id} accessibilityRole="button" onPress={() => submit(s.rfid_tag)} style={styles.suggestion}>
          <Text style={[styles.tag, { fontFamily: FONT_CODE }]}>{s.rfid_tag}</Text>
          <Text style={styles.sub}>
            {[speciesLabel(s.species), s.registration_record].filter(Boolean).join(' · ')}
          </Text>
        </Pressable>
      ))}
      {error ? <Banner tone="warn" text={error} /> : null}
      <Button title={submitLabel} icon="search-outline" disabled={!text.trim()} onPress={() => submit(text)} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: SPACE.md },
  suggestion: {
    minHeight: MIN_TOUCH,
    justifyContent: 'center',
    gap: SPACE.xs,
    padding: SPACE.md,
    backgroundColor: COLOR.panel,
    borderWidth: 1,
    borderColor: COLOR.control,
    borderRadius: RADIUS.field,
  },
  tag: { fontSize: FONT_SIZE.base, color: COLOR.text },
  sub: { fontSize: FONT_SIZE.small, color: COLOR.textDim },
});
