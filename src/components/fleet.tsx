import { Pressable, StyleSheet, Text, View } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';

import { colors, radius, space, typography } from '../constants/theme';
import type { Machine, WorkRecord } from '../data/fleet';
import { Card } from './ui';

export function StatusBadge({ status }: { status: Machine['status'] | WorkRecord['status'] }) {
  const available = status === 'Available' || status === 'Completed';
  return (
    <View style={[styles.badge, available ? styles.badgeGood : styles.badgeInfo]}>
      <View style={[styles.badgeDot, available ? styles.dotGood : styles.dotInfo]} />
      <Text style={[styles.badgeText, available ? styles.textGood : styles.textInfo]}>{status}</Text>
    </View>
  );
}

export function MachineCard({
  machine,
  action,
  onAction,
}: {
  machine: Machine;
  action?: string;
  onAction?: () => void;
}) {
  return (
    <Card style={styles.machineCard}>
      <View style={styles.machineIcon}>
        <MaterialCommunityIcons
          name={machine.name === 'Truck' ? 'truck-outline' : 'dump-truck'}
          size={21}
          color={colors.primary}
        />
      </View>
      <View style={styles.machineCopy}>
        <View style={styles.machineHeading}>
          <Text style={styles.machineId}>{machine.id} · {machine.name}</Text>
          <StatusBadge status={machine.status} />
        </View>
        <Text style={styles.machineSubtext}>
          {machine.operator} · Operator ID {machine.operatorId}
        </Text>
        {action && onAction ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={action}
            onPress={onAction}
            style={styles.inlineAction}
          >
            <Text style={styles.inlineActionText}>{action}</Text>
            <MaterialCommunityIcons name="chevron-right" size={18} color={colors.primary} />
          </Pressable>
        ) : null}
      </View>
    </Card>
  );
}

export function RecordCard({
  record,
  onPress,
}: {
  record: WorkRecord;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Open work record ${record.machineId}, ${record.date}`}
      onPress={onPress}
      style={({ pressed }) => [pressed ? styles.pressed : null]}
    >
      <Card style={styles.recordCard}>
        <View style={styles.recordIcon}>
          <MaterialCommunityIcons name="file-document-outline" size={20} color={colors.primary} />
        </View>
        <View style={styles.recordCopy}>
          <Text style={styles.machineId}>{record.machineId} · {record.machineName}</Text>
          <Text style={styles.machineSubtext}>
            {record.date.replace('October', 'Oct')} · {record.duration}
          </Text>
        </View>
        <MaterialCommunityIcons name="chevron-right" size={20} color={colors.muted} />
      </Card>
    </Pressable>
  );
}

export function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ComponentProps<typeof MaterialCommunityIcons>['name'];
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <MaterialCommunityIcons name={icon} size={16} color={colors.primary} />
      </View>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

export function MetricCard({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metricCard}>
      <Text style={styles.metricValue}>{value}</Text>
      <Text style={styles.metricLabel}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    minHeight: 24,
    borderRadius: radius.pill,
    paddingHorizontal: space.sm,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  badgeGood: {
    backgroundColor: colors.successSoft,
  },
  badgeInfo: {
    backgroundColor: colors.primarySoft,
  },
  badgeDot: {
    width: 5,
    height: 5,
    borderRadius: radius.pill,
  },
  dotGood: {
    backgroundColor: colors.success,
  },
  dotInfo: {
    backgroundColor: colors.primary,
  },
  badgeText: {
    fontFamily: typography.semibold,
    fontSize: 9,
  },
  textGood: {
    color: colors.success,
  },
  textInfo: {
    color: colors.primaryDark,
  },
  machineCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.md,
    marginBottom: space.md,
    padding: space.md,
  },
  machineIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  machineCopy: {
    flex: 1,
    gap: 5,
  },
  machineHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: space.sm,
  },
  machineId: {
    flexShrink: 1,
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 12,
  },
  machineSubtext: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 10,
  },
  inlineAction: {
    minHeight: 44,
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 4,
    marginTop: 2,
  },
  inlineActionText: {
    color: colors.primary,
    fontFamily: typography.semibold,
    fontSize: 11,
  },
  recordCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    marginBottom: space.md,
    padding: space.md,
  },
  recordIcon: {
    width: 42,
    height: 42,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  recordCopy: {
    flex: 1,
    gap: 5,
  },
  pressed: {
    opacity: 0.82,
  },
  infoRow: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  infoIcon: {
    width: 32,
    height: 32,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  infoLabel: {
    flex: 1,
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 11,
  },
  infoValue: {
    color: colors.ink,
    fontFamily: typography.semibold,
    fontSize: 11,
  },
  metricCard: {
    flex: 1,
    minHeight: 82,
    padding: space.md,
    borderRadius: radius.md,
    backgroundColor: colors.primarySoft,
    justifyContent: 'center',
    gap: space.xs,
  },
  metricValue: {
    color: colors.primaryDark,
    fontFamily: typography.bold,
    fontSize: 18,
  },
  metricLabel: {
    color: colors.muted,
    fontFamily: typography.semibold,
    fontSize: 10,
  },
});
