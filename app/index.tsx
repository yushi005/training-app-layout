import { Redirect } from 'expo-router';
import { useAuth } from '@/context/AuthContext';

export default function Index() {
  const { session, loading } = useAuth();
  if (loading) return null;
  return session ? <Redirect href="/(tabs)/home" /> : <Redirect href="/(auth)/sign-in" />;
}
