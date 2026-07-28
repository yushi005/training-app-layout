import { StyleSheet, Text, View } from 'react-native';
import { colors, font, radius } from '@/theme/colors';
import type { ModuleId } from '@/data/modules';

const map: Record<ModuleId, { bg: string; fg: string }> = {
  BNS: { bg: colors.moduleBns, fg: colors.moduleBnsFg },
  BNSS: { bg: colors.moduleBnss, fg: colors.moduleBnssFg },
  BSA: { bg: colors.moduleBsa, fg: colors.moduleBsaFg },
};

type Props = {
  id: ModuleId;
  size?: 'sm' | 'md' | 'lg';
};

export function ModuleBadge({ id, size = 'md' }: Props) {
  const c = map[id];
  const dim = size === 'lg' ? 64 : size === 'sm' ? 36 : 52;
  const fs = size === 'lg' ? font.body : size === 'sm' ? font.tiny : font.small;
  return (
    <View style={[styles.box, { width: dim, height: dim, backgroundColor: c.bg }]}>
      <Text style={[styles.text, { fontSize: fs, color: c.fg }]}>{id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontWeight: '800',
    letterSpacing: 0.4,
  },
});
