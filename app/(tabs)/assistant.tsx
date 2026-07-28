import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Markdown from 'react-native-markdown-display';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ask, type RagCitation } from '@/api/ragClient';
import type { ModuleId } from '@/data/modules';
import { colors, font, radius, spacing } from '@/theme/colors';

type Role = 'user' | 'assistant';

type Message = {
  id: string;
  role: Role;
  text: string;
  citations?: RagCitation[];
};

const MODULE_CHOICES: ModuleId[] = ['BNS', 'BNSS', 'BSA'];

let msgCounter = 0;
const nextId = () => `m_${++msgCounter}`;

export default function AssistantScreen() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [scope, setScope] = useState<ModuleId[]>([]);
  const [loading, setLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | undefined>(undefined);
  const listRef = useRef<FlatList<Message>>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => abortRef.current?.abort();
  }, []);

  const scrollToEnd = useCallback(() => {
    setTimeout(() => listRef.current?.scrollToEnd({ animated: true }), 60);
  }, []);

  const resetConversation = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setMessages([]);
    setConversationId(undefined);
    setLoading(false);
  };

  const toggleScope = (id: ModuleId) => {
    setScope((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const send = async () => {
    const question = input.trim();
    if (!question || loading) return;
    const userMsg: Message = { id: nextId(), role: 'user', text: question };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setLoading(true);
    scrollToEnd();

    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await ask(
        {
          question,
          moduleScope: scope.length ? scope : undefined,
          conversationId,
        },
        controller.signal,
      );
      const reply: Message = {
        id: nextId(),
        role: 'assistant',
        text: res.answer,
        citations: res.citations,
      };
      setMessages((m) => [...m, reply]);
      if (res.conversationId) setConversationId(res.conversationId);
    } catch (e: any) {
      if (e?.name === 'AbortError') return;
      Alert.alert('Assistant unavailable', e?.message ?? 'Please try again.');
      setMessages((m) => [
        ...m,
        {
          id: nextId(),
          role: 'assistant',
          text: '_Sorry, I could not reach the training assistant. Please check your connection and try again._',
        },
      ]);
    } finally {
      setLoading(false);
      scrollToEnd();
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
        style={{ flex: 1 }}
      >
        <View style={styles.header}>
          <View style={{ flex: 1 }}>
            <Text style={styles.title}>Training Assistant</Text>
            <Text style={styles.subtitle}>Ask about BNS, BNSS, BSA</Text>
          </View>
          <Pressable onPress={resetConversation} hitSlop={8} style={styles.newBtn}>
            <Ionicons name="add" size={16} color={colors.dpBlue} />
            <Text style={styles.newBtnText}>New</Text>
          </Pressable>
        </View>

        <View style={styles.scopeRow}>
          {MODULE_CHOICES.map((id) => {
            const active = scope.includes(id);
            return (
              <Pressable
                key={id}
                onPress={() => toggleScope(id)}
                style={[styles.scopeChip, active && styles.scopeChipActive]}
              >
                <Text style={[styles.scopeText, active && styles.scopeTextActive]}>{id}</Text>
              </Pressable>
            );
          })}
          {scope.length > 0 ? (
            <Pressable onPress={() => setScope([])} hitSlop={8} style={styles.clearScope}>
              <Text style={styles.clearScopeText}>Clear</Text>
            </Pressable>
          ) : (
            <Text style={styles.scopeHint}>All modules</Text>
          )}
        </View>

        {messages.length === 0 && !loading ? (
          <View style={styles.empty}>
            <Ionicons name="chatbubbles-outline" size={40} color={colors.textMuted} />
            <Text style={styles.emptyTitle}>How can I help?</Text>
            <Text style={styles.emptySub}>
              Ask about a section, procedure, or point of evidence. e.g., "Arrest procedure under BNSS".
            </Text>
          </View>
        ) : (
          <FlatList
            ref={listRef}
            data={messages}
            keyExtractor={(m) => m.id}
            contentContainerStyle={styles.messages}
            renderItem={({ item }) => <MessageBubble msg={item} />}
            onContentSizeChange={scrollToEnd}
            ListFooterComponent={loading ? <TypingIndicator /> : null}
          />
        )}

        <View style={styles.inputBar}>
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Ask about a section, procedure, or evidence..."
            placeholderTextColor={colors.textMuted}
            style={styles.textInput}
            multiline
            editable={!loading}
            onSubmitEditing={send}
            blurOnSubmit={false}
          />
          <Pressable
            onPress={send}
            disabled={loading || !input.trim()}
            style={[
              styles.sendBtn,
              (loading || !input.trim()) && { opacity: 0.5 },
            ]}
          >
            <Ionicons name="arrow-up" size={20} color={colors.textOnDark} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

function MessageBubble({ msg }: { msg: Message }) {
  if (msg.role === 'user') {
    return (
      <View style={[styles.row, { justifyContent: 'flex-end' }]}>
        <View style={styles.userBubble}>
          <Text style={styles.userText}>{msg.text}</Text>
        </View>
      </View>
    );
  }
  return (
    <View style={[styles.row, { justifyContent: 'flex-start' }]}>
      <View style={styles.aiBubble}>
        <Markdown style={mdStyles}>{msg.text}</Markdown>
        {msg.citations && msg.citations.length > 0 ? (
          <View style={styles.citations}>
            {msg.citations.map((c, i) => (
              <View key={i} style={styles.citation}>
                <Ionicons name="bookmark" size={12} color={colors.dpBlue} />
                <Text style={styles.citationText} numberOfLines={2}>
                  {[c.moduleId, c.section, c.title].filter(Boolean).join(' · ')}
                </Text>
              </View>
            ))}
          </View>
        ) : null}
      </View>
    </View>
  );
}

function TypingIndicator() {
  return (
    <View style={styles.typing}>
      <ActivityIndicator size="small" color={colors.dpBlue} />
      <Text style={styles.typingText}>Assistant is typing…</Text>
    </View>
  );
}

const mdStyles = {
  body: { color: colors.textPrimary, fontSize: font.body, lineHeight: 22 },
  heading1: { color: colors.textPrimary, fontSize: font.h2, fontWeight: '800' as const, marginTop: 4 },
  heading2: { color: colors.textPrimary, fontSize: font.h3, fontWeight: '700' as const, marginTop: 6 },
  strong: { fontWeight: '700' as const },
  bullet_list: { marginTop: 4 },
  list_item: { marginBottom: 2 },
  code_inline: {
    backgroundColor: colors.surface,
    borderRadius: 4,
    paddingHorizontal: 4,
    fontFamily: Platform.select({ ios: 'Menlo', android: 'monospace' }),
  },
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    gap: spacing.md,
  },
  title: {
    fontSize: font.h2,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  subtitle: {
    marginTop: 2,
    fontSize: font.small,
    color: colors.textSecondary,
  },
  newBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.dpBlue,
    backgroundColor: colors.dpBlueTint,
  },
  newBtnText: {
    fontSize: font.small,
    fontWeight: '700',
    color: colors.dpBlue,
  },
  scopeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  scopeChip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  scopeChipActive: {
    borderColor: colors.dpBlue,
    backgroundColor: colors.dpBlue,
  },
  scopeText: {
    fontSize: font.tiny,
    fontWeight: '700',
    color: colors.textSecondary,
    letterSpacing: 0.4,
  },
  scopeTextActive: {
    color: colors.textOnDark,
  },
  scopeHint: {
    marginLeft: spacing.sm,
    fontSize: font.small,
    color: colors.textMuted,
  },
  clearScope: {
    marginLeft: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  clearScopeText: {
    fontSize: font.small,
    color: colors.dpRed,
    fontWeight: '600',
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xl,
    gap: spacing.sm,
  },
  emptyTitle: {
    fontSize: font.h3,
    fontWeight: '700',
    color: colors.textPrimary,
    marginTop: spacing.sm,
  },
  emptySub: {
    fontSize: font.body,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  messages: {
    padding: spacing.xl,
    gap: spacing.md,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
  },
  userBubble: {
    maxWidth: '82%',
    backgroundColor: colors.dpBlue,
    borderRadius: radius.lg,
    borderBottomRightRadius: 4,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
  },
  userText: {
    color: colors.textOnDark,
    fontSize: font.body,
    lineHeight: 22,
  },
  aiBubble: {
    maxWidth: '92%',
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    borderBottomLeftRadius: 4,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  citations: {
    marginTop: spacing.md,
    gap: 4,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingTop: spacing.sm,
  },
  citation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  citationText: {
    fontSize: font.tiny,
    color: colors.textSecondary,
    flex: 1,
  },
  typing: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.sm,
  },
  typingText: {
    fontSize: font.small,
    color: colors.textSecondary,
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    backgroundColor: colors.bg,
  },
  textInput: {
    flex: 1,
    minHeight: 48,
    maxHeight: 140,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
    fontSize: font.body,
    color: colors.textPrimary,
  },
  sendBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.dpBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
