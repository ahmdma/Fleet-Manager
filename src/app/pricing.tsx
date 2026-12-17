import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { InfoRow } from '../components/fleet';
import { Button, Card, Screen, ScreenHeader } from '../components/ui';
import { colors, space, typography } from '../constants/theme';
import { hourlyRate, type WorkRecord } from '../data/fleet';
import { useFleet } from '../store/fleet-context';

export default function PricingScreen() {
  const { recordId } = useLocalSearchParams<{ recordId?: string }>();
  const { records } = useFleet();
  const record: WorkRecord | undefined = recordId
    ? records.find((item) => item.id === recordId)
    : records[0];

  if (!record) {
    return (
      <Screen>
        <ScreenHeader title="Pricing" back />
        <Card style={styles.breakdown}>
          <Text style={styles.breakdownTitle}>Work record not found</Text>
          <Text style={styles.priceCaption}>Return to records and open a work record to review its pricing.</Text>
          <Button title="Back to records" onPress={() => router.replace('/(tabs)/records')} />
        </Card>
      </Screen>
    );
  }

  const rows = [
    { label: 'Hourly rate', value: `${new Intl.NumberFormat('en-US').format(hourlyRate)} IQD` },
    { label: 'Recorded time', value: record.duration },
    { label: 'Fuel and service', value: 'Included' },
  ];

  return (
    <Screen footer={<Button title="Back to work record" variant="secondary" onPress={() => router.back()} />}>
      <ScreenHeader
        title="Pricing"
        subtitle={`${record.date} · ${record.machineName} shift`}
        eyebrow={`Cost breakdown / ${record.machineId}`}
        back
      />
      <Card style={styles.priceCard}>
        <Text style={styles.priceLabel}>TOTAL PRICE</Text>
        <Text style={styles.price}>{record.total}</Text>
        <Text style={styles.priceCaption}>For {record.duration} of recorded work</Text>
      </Card>
      <Card style={styles.breakdown}>
        <Text style={styles.breakdownTitle}>Price breakdown</Text>
        {rows.map((item) => (
          <InfoRow key={item.label} icon="cash-multiple" label={item.label} value={item.value} />
        ))}
        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>{record.total}</Text>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  priceCard: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
    paddingVertical: space.xl,
  },
  priceLabel: {
    color: '#DCE8FF',
    fontFamily: typography.bold,
    fontSize: 9,
    letterSpacing: 0.6,
  },
  price: {
    color: colors.surface,
    fontFamily: typography.bold,
    fontSize: 28,
    marginTop: space.sm,
  },
  priceCaption: {
    color: '#DCE8FF',
    fontFamily: typography.regular,
    fontSize: 11,
    marginTop: space.xs,
  },
  breakdown: {
    marginTop: space.lg,
  },
  breakdownTitle: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 13,
    marginBottom: space.sm,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: space.md,
    marginTop: space.sm,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.border,
  },
  totalLabel: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 12,
  },
  totalValue: {
    color: colors.primary,
    fontFamily: typography.bold,
    fontSize: 14,
  },
});
