import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '@/components/Card';
import { ModuleBadge } from '@/components/ModuleBadge';
import { ScreenHeader } from '@/components/ScreenHeader';
import { modules } from '@/data/modules';
import { colors, font, spacing } from '@/theme/colors';

export default function LibraryScreen() {
  const router = useRouter();
  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <ScreenHeader title="Library" subtitle="Choose a module to view its training PDFs" />

        <View style={{ gap: spacing.md }}>
          {modules.map((m) => (
            <Card
              key={m.id}
              onPress={() => router.push(`/module/${m.id}`)}
              style={styles.moduleCard}
            >
              <ModuleBadge id={m.id} />
              <View style={{ flex: 1 }}>
                <Text style={styles.moduleTitle}>{m.title}</Text>
                <Text style={styles.moduleDesc}>{m.shortDescription}</Text>
                <View style={styles.metaRow}>
                  <Ionicons name="document-text-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>{m.docs.length} documents</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
            </Card>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.xl, paddingBottom: spacing.xxl },
  moduleCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  moduleTitle: {
    fontSize: font.h3,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  moduleDesc: {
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
});
