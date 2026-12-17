import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { InfoRow } from '../../../components/fleet';
import { Button, Card, Screen, ScreenHeader } from '../../../components/ui';
import { colors, radius, space, typography } from '../../../constants/theme';
import { machines } from '../../../data/fleet';

export default function ConfirmReturnScreen() {
  const { machineId } = useLocalSearchParams<{ machineId: string }>();
  const machine = machines.find((item) => item.id === machineId);

  if (!machine) {
    return (
      <Screen>
        <ScreenHeader title="Confirm return" back />
        <Card style={styles.noticeCard}>
          <Text style={styles.noticeTitle}>Machine not found</Text>
          <Text style={styles.noticeCopy}>This machine is not in the current fleet list.</Text>
          <Button title="Back to dispatch" onPress={() => router.replace('/(tabs)/dispatch')} />
        </Card>
      </Screen>
    );
  }

  return (
    <Screen footer={<Button title="Send return notice" onPress={() => router.push({ pathname: '/return/[machineId]/sent', params: { machineId: machine.id } })} />}>
      <ScreenHeader
        title="Confirm return"
        subtitle={`Send a return-to-base notice for this ${machine.name.toLowerCase()}.`}
        eyebrow={`Dispatch / ${machine.id}`}
        back
      />

      <Card style={styles.machineCard}>
        <View style={styles.machineIcon}>
          <MaterialCommunityIcons
            name={machine.name === 'Truck' ? 'truck-outline' : 'dump-truck'}
            size={23}
            color={colors.primary}
          />
        </View>
        <View style={styles.machineCopy}>
          <Text style={styles.machineTitle}>{machine.id} · {machine.name}</Text>
          <Text style={styles.machineSubtitle}>Operator ID {machine.operatorId}</Text>
        </View>
      </Card>

      <Card style={styles.destinationCard}>
        <InfoRow icon="map-marker-outline" label="Destination" value="Base" />
        <View style={styles.notice}>
          <MaterialCommunityIcons name="information-outline" size={17} color={colors.primary} />
          <Text style={styles.noticeText}>The operator will see this return request.</Text>
        </View>
      </Card>
      <Button title="Cancel" variant="secondary" onPress={() => router.back()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  machineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
  },
  machineIcon: {
    width: 44,
    height: 44,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
  },
  machineCopy: {
    flex: 1,
  },
  machineTitle: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 13,
  },
  machineSubtitle: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 10,
    marginTop: space.xs,
  },
  destinationCard: {
    marginTop: space.lg,
    marginBottom: space.lg,
  },
  notice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    marginTop: space.md,
    padding: space.md,
    borderRadius: radius.sm,
    backgroundColor: colors.primarySoft,
  },
  noticeText: {
    flex: 1,
    color: colors.primaryDark,
    fontFamily: typography.semibold,
    fontSize: 11,
  },
  noticeCard: {
    gap: space.md,
  },
  noticeTitle: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 18,
  },
  noticeCopy: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 12,
  },
});
