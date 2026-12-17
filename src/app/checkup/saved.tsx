import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { InfoRow, StatusBadge } from '../../components/fleet';
import { Button, Card, Screen } from '../../components/ui';
import { colors, radius, space, typography } from '../../constants/theme';
import { useFleet } from '../../store/fleet-context';

export default function SavedScreen() {
  const { recordId } = useLocalSearchParams<{ recordId: string }>();
  const { records } = useFleet();
  const record = records.find((item) => item.id === recordId);

  if (!record) {
    return (
      <Screen>
        <View style={styles.missing}>
          <Text style={styles.title}>Saved record not found</Text>
          <Text style={styles.copy}>Return to records to review available work.</Text>
          <Button title="View records" onPress={() => router.replace('/(tabs)/records')} />
        </View>
      </Screen>
    );
  }

  return (
    <Screen scroll={false}>
      <View style={styles.content}>
        <View style={styles.successIcon}>
          <MaterialCommunityIcons name="check" size={34} color={colors.success} />
        </View>
        <Text style={styles.eyebrow}>RECORD SAVED</Text>
        <Text style={styles.title}>Shift recorded</Text>
        <Text style={styles.copy}>This work is ready for the manager to review.</Text>

        <Card style={styles.recordCard}>
          <View style={styles.recordHeading}>
            <View>
              <Text style={styles.machineName}>{record.machineId} · {record.machineName}</Text>
              <Text style={styles.machineMeta}>{record.operator} · Operator ID {record.operatorId}</Text>
            </View>
            <StatusBadge status={record.status} />
          </View>
          <InfoRow icon="map-marker-outline" label="Work location" value={record.location} />
          <InfoRow icon="clock-outline" label="Shift time" value={`${record.startTime} – ${record.endTime}`} />
          <InfoRow icon="calendar-month-outline" label="Date" value={record.date} />
        </Card>
      </View>
      <View style={styles.footer}>
        <Button title="View work records" onPress={() => router.replace('/(tabs)/records')} />
        <Button
          title="Go to Home"
          variant="secondary"
          onPress={() => router.replace('/(tabs)/home')}
        />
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
    fontSize: 23,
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
    marginBottom: space.lg,
    maxWidth: 280,
  },
  recordCard: {
    width: '100%',
    padding: space.md,
  },
  recordHeading: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.sm,
    paddingBottom: space.sm,
  },
  machineName: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 12,
  },
  machineMeta: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 9,
    marginTop: space.xs,
  },
  footer: {
    gap: space.sm,
    paddingHorizontal: space.lg,
    paddingBottom: space.lg,
  },
  missing: {
    flex: 1,
    justifyContent: 'center',
    gap: space.md,
  },
});
