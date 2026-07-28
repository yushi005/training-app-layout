import { useMemo, useState } from 'react';
import { Alert, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as WebBrowser from 'expo-web-browser';
import { Card } from '@/components/Card';
import { ScreenHeader } from '@/components/ScreenHeader';
import { formatSize, getModule, type ModuleId } from '@/data/modules';
import { colors, font, radius, spacing } from '@/theme/colors';

function chipBg(id: ModuleId): string {
  if (id === 'BNS') return colors.moduleBns;
  if (id === 'BNSS') return colors.moduleBnss;
  return colors.moduleBsa;
}

export default function ModuleDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [query, setQuery] = useState('');
  const module = getModule(id as ModuleId);

  const filtered = useMemo(() => {
    if (!module) return [];
    const q = query.trim().toLowerCase();
    if (!q) return module.docs;
    return module.docs.filter(
      (d) => d.title.toLowerCase().includes(q) || d.subtitle.toLowerCase().includes(q),
    );
  }, [module, query]);

  if (!module) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <ScreenHeader title="Not found" showBack />
        <Text style={styles.empty}>This module doesn't exist.</Text>
      </SafeAreaView>
    );
  }

  const openPdf = async (url: string) => {
    try {
      await WebBrowser.openBrowserAsync(url);
    } catch (e: any) {
      Alert.alert('Cannot open PDF', e?.message ?? 'Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.tagRow}>
          <View style={[styles.chip, { backgroundColor: chipBg(module.id) }]}>
            <Text style={styles.chipText}>{module.id}</Text>
          </View>
        </View>
        <ScreenHeader
          title={module.title}
          subtitle={`${module.longDescription} · ${module.year}`}
          showBack
        />

        <View style={styles.searchBox}>
          <Ionicons name="search" size={18} color={colors.textMuted} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search documents..."
            placeholderTextColor={colors.textMuted}
            style={styles.searchInput}
          />
        </View>

        <View style={{ gap: spacing.md, marginTop: spacing.lg }}>
          {filtered.map((doc) => (
            <Card key={doc.id} onPress={() => openPdf(doc.url)} style={styles.docCard}>
              <View style={styles.docIcon}>
                <Ionicons name="document-text" size={22} color={colors.dpBlue} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.docTitle}>{doc.title}</Text>
                <Text style={styles.docSub}>{doc.subtitle}</Text>
                <View style={styles.metaRow}>
                  <Ionicons name="reader-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>
                    {doc.pages} pages · {formatSize(doc.sizeKb)}
                  </Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
            </Card>
          ))}
          {filtered.length === 0 ? (
            <Text style={styles.empty}>No documents match "{query}".</Text>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.xl, paddingBottom: spacing.xxl },
  tagRow: { flexDirection: 'row', marginBottom: spacing.sm },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: radius.pill,
    backgroundColor: colors.moduleBns,
  },
  chipText: {
    fontSize: font.tiny,
    fontWeight: '800',
    color: colors.dpBlue,
    letterSpacing: 0.4,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    paddingHorizontal: spacing.lg,
    minHeight: 48,
  },
  searchInput: {
    flex: 1,
    fontSize: font.body,
    color: colors.textPrimary,
    paddingVertical: 0,
  },
  docCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  docIcon: {
    width: 48,
    height: 48,
    borderRadius: radius.md,
    backgroundColor: colors.dpBlueTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  docTitle: {
    fontSize: font.body,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  docSub: {
    marginTop: 2,
    fontSize: font.small,
    color: colors.textSecondary,
  },
  metaRow: {
    marginTop: spacing.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  metaText: {
    color: colors.textMuted,
    fontSize: font.tiny,
    fontWeight: '600',
  },
  empty: {
    color: colors.textSecondary,
    padding: spacing.xl,
    textAlign: 'center',
  },
});
