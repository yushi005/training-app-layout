import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Card } from '@/components/Card';
import { ModuleBadge } from '@/components/ModuleBadge';
import { useAuth } from '@/context/AuthContext';
import { modules, totalManuals } from '@/data/modules';
import { colors, font, radius, spacing } from '@/theme/colors';

export default function HomeScreen() {
  const { session } = useAuth();
  const router = useRouter();
  const firstName = session?.name.split(' ')[0] ?? 'Cadet';

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View style={styles.badge}>
            <Ionicons name="shield-checkmark" size={14} color={colors.textOnDark} />
            <Text style={styles.badgeText}>Official Training</Text>
          </View>
          <Text style={styles.heroTitle}>Welcome, {firstName}</Text>
          <Text style={styles.heroMeta}>{totalManuals} manuals · {modules.length} modules</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.h2}>Law Modules</Text>
          <Text style={styles.sub}>New Indian Criminal Codes, 2023</Text>
        </View>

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
                <Text style={styles.moduleDesc} numberOfLines={1}>
                  {m.shortDescription}
                </Text>
                <View style={styles.metaRow}>
                  <Ionicons name="document-text-outline" size={14} color={colors.textMuted} />
                  <Text style={styles.metaText}>{m.docs.length} PDFs</Text>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
            </Card>
          ))}
        </View>

        <Card
          onPress={() => router.push('/(tabs)/assistant')}
          style={styles.assistantCta}
        >
          <View style={styles.sparkBox}>
            <Ionicons name="sparkles" size={20} color={colors.textOnDark} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.ctaTitle}>Ask the AI Assistant</Text>
            <Text style={styles.ctaSub}>Get answers on BNS, BNSS & BSA sections</Text>
          </View>
          <Ionicons name="arrow-forward" size={22} color={colors.textOnDark} />
        </Card>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.xl },
  hero: {
    backgroundColor: colors.dpBlue,
    borderRadius: radius.xl,
    padding: spacing.xl,
    minHeight: 180,
    justifyContent: 'flex-end',
    gap: spacing.sm,
  },
  badge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 6,
    backgroundColor: colors.dpRed,
    borderRadius: radius.pill,
  },
  badgeText: {
    color: colors.textOnDark,
    fontSize: font.tiny,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  heroTitle: {
    color: colors.textOnDark,
    fontSize: font.h1,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  heroMeta: {
    color: '#C7D3E5',
    fontSize: font.small,
  },
  section: { gap: 2 },
  h2: {
    fontSize: font.h2,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  sub: {
    fontSize: font.body,
    color: colors.textSecondary,
  },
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
  assistantCta: {
    backgroundColor: colors.dpBlueDark,
    borderColor: colors.dpBlueDark,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.lg,
  },
  sparkBox: {
    width: 42,
    height: 42,
    borderRadius: radius.md,
    backgroundColor: colors.dpRed,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ctaTitle: {
    color: colors.textOnDark,
    fontSize: font.body,
    fontWeight: '700',
  },
  ctaSub: {
    color: '#C7D3E5',
    fontSize: font.small,
    marginTop: 2,
  },
});
