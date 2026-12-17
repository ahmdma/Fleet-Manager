import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { InfoRow, StatusBadge } from '../../components/fleet';
import { Button, Card, Screen, ScreenHeader } from '../../components/ui';
import { colors, space, typography } from '../../constants/theme';
import { useFleet } from '../../store/fleet-context';

export default function RecordDetailScreen() {
  const { recordId } = useLocalSearchParams<{ recordId: string }>();
  const { records } = useFleet();
  const record = records.find((item) => item.id === recordId);

  if (!record) {
    return (
      <Screen>
        <ScreenHeader title="Work record" back />
        <Card style={styles.notFound}>
          <Text style={styles.notFoundTitle}>Record not found</Text>
          <Text style={styles.notFoundCopy}>This work record is not available in this session.</Text>
          <Button title="Back to records" onPress={() => router.replace('/(tabs)/records')} />
        </Card>
      </Screen>
    );
  }

  return (
    <Screen footer={<Button title="View pricing" onPress={() => router.push({ pathname: '/pricing', params: { recordId: record.id } })} />}>
      <ScreenHeader
        title={`${record.machineName} work shift`}
        subtitle={record.date}
        eyebrow={`Work record / ${record.machineId}`}
        back
      />

      <Card style={styles.totalCard}>
        <Text style={styles.totalLabel}>TOTAL TIME</Text>
        <Text style={styles.totalValue}>{record.duration}</Text>
        <View style={styles.statusLine}>
          <StatusBadge status={record.status} />
          <Text style={styles.recordNumber}>{record.machineId}</Text>
        </View>
      </Card>

      <Card style={styles.detailsCard}>
        <Text style={styles.cardTitle}>Record details</Text>
        <InfoRow icon="account-outline" label="Operator ID" value={record.operatorId} />
        <InfoRow icon="truck-outline" label="Machine ID" value={record.machineId} />
        <InfoRow icon="calendar-month-outline" label="Date" value={record.date} />
        <InfoRow icon="clock-outline" label="Shift time" value={`${record.startTime} – ${record.endTime}`} />
        <InfoRow icon="map-marker-outline" label="Work location" value={record.location} />
      </Card>

      <Card style={styles.pricingPreview}>
        <Text style={styles.previewLabel}>TOTAL PRICE</Text>
        <Text style={styles.previewValue}>{record.total}</Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  totalCard: {
    backgroundColor: colors.ink,
    borderColor: colors.ink,
  },
  totalLabel: {
    color: '#D5E0F2',
    fontFamily: typography.bold,
    fontSize: 9,
    letterSpacing: 0.6,
  },
  totalValue: {
    color: colors.surface,
    fontFamily: typography.bold,
    fontSize: 28,
    marginTop: space.sm,
  },
  statusLine: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: space.md,
  },
  recordNumber: {
    color: '#D5E0F2',
    fontFamily: typography.semibold,
    fontSize: 11,
  },
  detailsCard: {
    marginTop: space.lg,
  },
  cardTitle: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 13,
    marginBottom: space.sm,
  },
  pricingPreview: {
    marginTop: space.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  previewLabel: {
    color: colors.muted,
    fontFamily: typography.bold,
    fontSize: 10,
  },
  previewValue: {
    color: colors.primary,
    fontFamily: typography.bold,
    fontSize: 15,
  },
  notFound: {
    gap: space.md,
  },
  notFoundTitle: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 18,
  },
  notFoundCopy: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 12,
  },
});
