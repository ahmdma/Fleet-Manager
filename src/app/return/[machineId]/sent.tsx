import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Card, Screen } from '../../../components/ui';
import { colors, radius, space, typography } from '../../../constants/theme';
import { machines } from '../../../data/fleet';

export default function ReturnSentScreen() {
  const { machineId } = useLocalSearchParams<{ machineId: string }>();
  const machine = machines.find((item) => item.id === machineId);

  if (!machine) {
    return (
      <Screen>
        <Card style={styles.errorCard}>
          <Text style={styles.title}>Machine not found</Text>
          <Text style={styles.copy}>This return request could not be matched to a machine.</Text>
        </Card>
      </Screen>
    );
  }

  return (
    <Screen scroll={false}>
      <View style={styles.content}>
        <View style={styles.successIcon}>
          <MaterialCommunityIcons name="check" size={34} color={colors.success} />
        </View>
        <Text style={styles.eyebrow}>NOTICE SENT</Text>
        <Text style={styles.title}>Bring Back signaled</Text>
        <Text style={styles.copy}>
          The operator of {machine.id} has been notified to return to base.
        </Text>

        <Card style={styles.machineCard}>
          <View style={styles.machineIcon}>
            <MaterialCommunityIcons name="dump-truck" size={20} color={colors.primary} />
          </View>
          <View style={styles.machineCopy}>
            <Text style={styles.machineName}>{machine.id} · {machine.name}</Text>
            <Text style={styles.machineMeta}>Return request sent</Text>
          </View>
        </Card>
      </View>
      <View style={styles.footer}>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.replace('/(tabs)/home')}
          style={({ pressed }) => [styles.homeButton, pressed ? styles.pressed : null]}
        >
          <Text style={styles.homeButtonText}>Go Back Home</Text>
        </Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.lg,
  },
  successIcon: {
    width: 76,
    height: 76,
    borderRadius: radius.pill,
    backgroundColor: colors.successSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.lg,
  },
  eyebrow: {
    color: colors.success,
    fontFamily: typography.bold,
    fontSize: 9,
    letterSpacing: 0.8,
  },
  title: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 22,
    textAlign: 'center',
    marginTop: space.sm,
  },
  copy: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: space.sm,
    maxWidth: 280,
  },
  machineCard: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    marginTop: space.section,
    padding: space.md,
  },
  machineIcon: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
  },
  machineCopy: {
    flex: 1,
  },
  machineName: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 12,
  },
  machineMeta: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 10,
    marginTop: space.xs,
  },
  footer: {
    paddingHorizontal: space.lg,
    paddingBottom: space.lg,
  },
  homeButton: {
    minHeight: 48,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primary,
  },
  homeButtonText: {
    color: colors.surface,
    fontFamily: typography.bold,
    fontSize: 13,
  },
  pressed: {
    opacity: 0.8,
  },
  errorCard: {
    gap: space.md,
  },
});
