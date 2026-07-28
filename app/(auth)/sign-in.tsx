import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { useAuth } from '@/context/AuthContext';
import { colors, font, radius, spacing } from '@/theme/colors';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const router = useRouter();

  const onSubmit = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing details', 'Enter email and password to continue.');
      return;
    }
    try {
      setLoading(true);
      await signIn(email.trim(), password);
      router.replace('/(tabs)/home');
    } catch (e: any) {
      Alert.alert('Sign in failed', e?.message ?? 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <View style={styles.brand}>
            <View style={styles.logo}>
              <Ionicons name="shield-checkmark" size={44} color={colors.textOnDark} />
            </View>
            <Text style={styles.brandTitle}>CadetCore</Text>
            <Text style={styles.brandSub}>Delhi Police · Official Training Portal</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.h1}>Welcome, Cadet</Text>
            <Text style={styles.p}>Sign in to access your training material.</Text>

            <TextField
              label="EMAIL"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
              placeholder="cadet@gov.in"
              autoComplete="email"
            />
            <TextField
              label="PASSWORD"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
              placeholder="Enter password"
            />

            <Button title="Sign In" onPress={onSubmit} loading={loading} />

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>New to CadetCore? </Text>
              <Link href="/(auth)/create-account" asChild>
                <Pressable hitSlop={8}>
                  <Text style={styles.link}>Create account</Text>
                </Pressable>
              </Link>
            </View>
          </View>

          <Text style={styles.foot}>Bharatiya Nyaya Sanhita · BNSS · BSA</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.xl, gap: spacing.xl },
  brand: { alignItems: 'center', marginTop: spacing.xl, gap: spacing.md },
  logo: {
    width: 76,
    height: 76,
    borderRadius: radius.lg,
    backgroundColor: colors.dpBlue,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: {
    fontSize: font.h1,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  brandSub: {
    fontSize: font.body,
    color: colors.textSecondary,
  },
  card: {
    borderRadius: radius.xl,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: spacing.xl,
    gap: spacing.md,
  },
  h1: {
    fontSize: font.h2,
    fontWeight: '800',
    color: colors.textPrimary,
  },
  p: {
    fontSize: font.body,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  footerRow: {
    marginTop: spacing.md,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: font.body,
    color: colors.textSecondary,
  },
  link: {
    fontSize: font.body,
    fontWeight: '700',
    color: colors.dpBlue,
  },
  foot: {
    textAlign: 'center',
    color: colors.textMuted,
    fontSize: font.small,
  },
});
