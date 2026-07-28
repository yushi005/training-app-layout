import { useState } from 'react';
import { Alert, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from '@/components/Button';
import { TextField } from '@/components/TextField';
import { useAuth } from '@/context/AuthContext';
import { colors, font, radius, spacing } from '@/theme/colors';

export default function CreateAccountScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const router = useRouter();

  const onSubmit = async () => {
    if (!name.trim() || !email.trim() || password.length < 6) {
      Alert.alert('Check your details', 'Enter your name, a valid email, and a password of at least 6 characters.');
      return;
    }
    try {
      setLoading(true);
      await signUp(name.trim(), email.trim(), password);
      router.replace('/(tabs)/home');
    } catch (e: any) {
      Alert.alert('Registration failed', e?.message ?? 'Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={{ flex: 1 }}>
        <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
          <Pressable onPress={() => router.back()} hitSlop={12} style={styles.back}>
            <Ionicons name="chevron-back" size={22} color={colors.textPrimary} />
            <Text style={styles.backText}>Back</Text>
          </Pressable>

          <View>
            <Text style={styles.h1}>Create your Cadet ID</Text>
            <Text style={styles.p}>Register to access training PDFs and the AI assistant.</Text>
          </View>

          <View style={styles.card}>
            <TextField
              label="FULL NAME"
              value={name}
              onChangeText={setName}
              placeholder="e.g., Aarav Sharma"
              autoCapitalize="words"
              autoComplete="name"
            />
            <TextField
              label="EMAIL"
              value={email}
              onChangeText={setEmail}
              placeholder="cadet@gov.in"
              keyboardType="email-address"
              autoCapitalize="none"
              autoComplete="email"
            />
            <TextField
              label="PASSWORD"
              value={password}
              onChangeText={setPassword}
              placeholder="At least 6 characters"
              secureTextEntry
            />

            <Button title="Create Account" onPress={onSubmit} loading={loading} />

            <View style={styles.footerRow}>
              <Text style={styles.footerText}>Already enrolled? </Text>
              <Pressable onPress={() => router.replace('/(auth)/sign-in')} hitSlop={8}>
                <Text style={styles.link}>Sign in</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.bg },
  scroll: { padding: spacing.xl, gap: spacing.xl },
  back: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backText: {
    fontSize: font.body,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  h1: {
    fontSize: font.h1,
    fontWeight: '800',
    color: colors.textPrimary,
    letterSpacing: -0.5,
  },
  p: {
    marginTop: spacing.sm,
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
});
