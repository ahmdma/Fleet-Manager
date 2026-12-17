import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { MachineCard, RecordCard } from '../../components/fleet';
import {
  Button,
  Card,
  FleetLockup,
  PageEyebrow,
  Screen,
  SectionTitle,
} from '../../components/ui';
import { colors, radius, space, typography } from '../../constants/theme';
import { machines } from '../../data/fleet';
import { useFleet } from '../../store/fleet-context';

const quickActions = [
  { title: 'Dispatch', icon: 'truck-outline', route: '/(tabs)/dispatch' },
  { title: 'Records', icon: 'clipboard-list-outline', route: '/(tabs)/records' },
  { title: 'Checkup', icon: 'clipboard-check-outline', route: '/(tabs)/checkup' },
  { title: 'Pricing', icon: 'cash-multiple', route: '/pricing' },
] as const;

export default function HomeScreen() {
  const { records } = useFleet();

  return (
    <Screen>
      <View style={styles.topRow}>
        <FleetLockup />
        <Button
          title="Log out"
          variant="ghost"
          onPress={() => router.replace('/')}
          accessibilityLabel="Log out"
        />
      </View>
      <PageEyebrow>Operations overview</PageEyebrow>
      <Text style={styles.heading}>Fleet at a glance</Text>
      <Text style={styles.subheading}>Friday, 23 October 2026</Text>

      <Card style={styles.overviewCard}>
        <View style={styles.overviewTop}>
          <View>
            <Text style={styles.overviewLabel}>ACTIVE ON SITE</Text>
            <Text style={styles.overviewCount}>2 machines</Text>
            <Text style={styles.overviewMeta}>CT-482 · MD-97</Text>
          </View>
          <View style={styles.overviewIcon}>
            <MaterialCommunityIcons name="keyboard-return" size={23} color={colors.warning} />
          </View>
        </View>
        <Button
          title="View dispatch"
          variant="secondary"
          onPress={() => router.push('/(tabs)/dispatch')}
        />
      </Card>

      <SectionTitle title="Quick actions" />
      <View style={styles.actionGrid}>
        {quickActions.map((action) => (
          <Pressable
            key={action.title}
            accessibilityRole="button"
            accessibilityLabel={action.title}
            onPress={() => router.push(action.route)}
            style={({ pressed }) => [styles.action, pressed ? styles.actionPressed : null]}
          >
            <View style={styles.actionIcon}>
              <MaterialCommunityIcons
                name={action.icon}
                size={21}
                color={colors.primary}
              />
            </View>
            <Text style={styles.actionLabel}>{action.title}</Text>
          </Pressable>
        ))}
      </View>

      <SectionTitle title="Equipment status" action="Dispatch" onAction={() => router.push('/(tabs)/dispatch')} />
      {machines.filter((machine) => machine.id === 'CT-482' || machine.status === 'Available').map((machine) => (
        <MachineCard key={machine.id} machine={machine} />
      ))}

      <SectionTitle
        title="Recent work"
        action="See all"
        onAction={() => router.push('/(tabs)/records')}
      />
      {records.slice(0, 1).map((record) => (
        <RecordCard
          key={record.id}
          record={record}
          onPress={() => router.push({ pathname: '/records/[recordId]', params: { recordId: record.id } })}
        />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: space.xl,
  },
  heading: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 24,
    lineHeight: 32,
  },
  subheading: {
    marginTop: 3,
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 12,
  },
  overviewCard: {
    marginTop: space.lg,
    padding: space.lg,
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  overviewTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: space.lg,
  },
  overviewLabel: {
    color: '#DCE8FF',
    fontFamily: typography.bold,
    fontSize: 9,
    letterSpacing: 0.6,
  },
  overviewCount: {
    color: colors.surface,
    fontFamily: typography.bold,
    fontSize: 20,
    marginTop: 5,
  },
  overviewMeta: {
    color: '#DCE8FF',
    fontFamily: typography.regular,
    fontSize: 11,
    marginTop: 3,
  },
  overviewIcon: {
    width: 46,
    height: 46,
    borderRadius: radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primaryDark,
  },
  actionGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: space.sm,
  },
  action: {
    flex: 1,
    minHeight: 88,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.sm,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  actionPressed: {
    opacity: 0.75,
  },
  actionIcon: {
    width: 38,
    height: 38,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  actionLabel: {
    color: colors.text,
    fontFamily: typography.semibold,
    fontSize: 9,
  },
});
