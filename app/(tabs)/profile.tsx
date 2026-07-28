import { Alert, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/Button';
import { useAuth } from '@/context/AuthContext';
import { modules } from '@/data/modules';
import { colors, font, radius, spacing } from '@/theme/colors';

export default function ProfileScreen() {
  const { session, signOut } = useAuth();
  const router = useRouter();

  if (!session) return null;

  const initial = session.name.trim()[0]?.toUpperCase() ?? 'C';

  const onSignOut = () => {
    Alert.alert('Sign out', 'You will need to sign in again to access training material.', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign out',
        style: 'destructive',
        onPress: async () => {
          await signOut();
          router.replace('/(auth)/sign-in');
        },
      },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
          <Text style={styles.name}>{session.name}</Text>
          <View style={styles.rankPill}>
            <Ionicons name="ribbon" size={14} color={colors.dpBlue} />
            <Text style={styles.rankPillText}>{session.rank}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Row icon="shield-checkmark" label="RANK" value={session.rank} />
          <Divider />
          <Row icon="mail" label="EMAIL" value={session.email} />
          <Divider />
          <Row icon="information-circle" label="ABOUT" value="CadetCore v1.0" />
          <Divider />
          <Row
            icon="document-text"
            label="MODULES"
            value={modules.map((m) => m.id).join(' · ')}
          />
        </View>

        <Button title="Sign out" variant="danger" onPress={onSignOut} />
      </ScrollView>
    </SafeAreaView>
  );
}

function Row({ icon, label, value }: { icon: keyof typeof Ionicons.glyphMap; label: string; value: string }) {
  return (
    <View style={styles.row}>
      <View style={styles.rowIcon}>
        <Ionicons name={icon} size={18} color={colors.dpBlue} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowLabel}>{label}</Text>
        <Text style={styles.rowValue}>{value}</Text>
      </View>
    </View>
  );
}

function Divider() {
  return <View style={styles.divider} />;
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.xl },
  header: {
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  avatar: {
    width: 92,
    height: 92,
    borderRadius: 46,
    backgroundColor: colors.dpBlueTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: 44,
    fontWeight: '800',
    color: colors.dpBlue,
  },
  name: {
    fontSize: font.h1,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  rankPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    backgroundColor: colors.dpBlueTint,
    borderRadius: radius.pill,
  },
  rankPillText: {
    fontSize: font.small,
    color: colors.dpBlue,
    fontWeight: '700',
  },
  card: {
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
    overflow: 'hidden',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    padding: spacing.lg,
  },
  rowIcon: {
    width: 40,
    height: 40,
    borderRadius: radius.md,
    backgroundColor: colors.dpBlueTint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: {
    fontSize: font.tiny,
    fontWeight: '700',
    letterSpacing: 0.6,
    color: colors.textSecondary,
  },
  rowValue: {
    marginTop: 2,
    fontSize: font.body,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border,
    marginLeft: spacing.lg + 40 + spacing.md,
  },
});
