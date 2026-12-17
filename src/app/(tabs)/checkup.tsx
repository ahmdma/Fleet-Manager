import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Button, Card, LabeledInput, Screen, ScreenHeader } from '../../components/ui';
import { colors, radius, space, typography } from '../../constants/theme';
import { summarizeShift } from '../../data/fleet';
import { useFleet } from '../../store/fleet-context';

const locations = ['Site A', 'Main Yard'];

export default function CheckupScreen() {
  const [location, setLocation] = useState('');
  const [locationOpen, setLocationOpen] = useState(false);
  const [locationError, setLocationError] = useState(false);
  const [shiftError, setShiftError] = useState('');
  const [startTime, setStartTime] = useState('06:30 AM');
  const [endTime, setEndTime] = useState('04:00 PM');
  const [shiftDate, setShiftDate] = useState('23 October 2026');
  const { addWorkRecord } = useFleet();

  const saveWork = () => {
    if (!location) {
      setLocationError(true);
      setLocationOpen(true);
      return;
    }

    if (!summarizeShift(startTime, endTime)) {
      setShiftError('Enter a valid clock-out time after clock-in (for example, 02:00 PM).');
      return;
    }

    setShiftError('');
    const recordId = addWorkRecord(location, startTime, endTime, shiftDate);
    router.push({ pathname: '/checkup/saving', params: { recordId } });
  };

  return (
    <Screen footer={<Button title="Save work record" onPress={saveWork} />}>
      <ScreenHeader
        title="Today's work"
        subtitle="Review the shift, then choose its location."
        eyebrow="Task 2 / Record work"
      />

      <Card style={styles.machineCard}>
        <View style={styles.machineIcon}>
          <MaterialCommunityIcons name="dump-truck" size={22} color={colors.primary} />
        </View>
        <View style={styles.machineCopy}>
          <Text style={styles.machineName}>CT-482 · Loader</Text>
          <Text style={styles.machineMeta}>Operator ID 00353819</Text>
        </View>
        <View style={styles.status}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>On site</Text>
        </View>
      </Card>

      <Text style={styles.sectionTitle}>Work details</Text>
      <Text style={styles.fieldLabel}>Work location</Text>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={location ? `Work location: ${location}` : 'Select a work location'}
        accessibilityState={{ expanded: locationOpen }}
        onPress={() => {
          setLocationOpen((open) => !open);
          setLocationError(false);
        }}
        style={[styles.locationField, locationError ? styles.locationFieldError : null]}
      >
        <View style={styles.locationLeading}>
          <MaterialCommunityIcons name="map-marker-outline" size={18} color={colors.primary} />
          <Text style={[styles.locationText, location ? styles.locationSelected : null]}>
            {location || 'Select a location'}
          </Text>
        </View>
        <MaterialCommunityIcons
          name={locationOpen ? 'chevron-up' : 'chevron-down'}
          size={19}
          color={colors.muted}
        />
      </Pressable>
      {locationError ? (
        <View style={styles.errorRow}>
          <MaterialCommunityIcons name="alert-circle" size={15} color={colors.error} />
          <Text style={styles.errorText}>Select a work location before saving.</Text>
        </View>
      ) : null}
      {locationOpen ? (
        <View style={styles.locationOptions}>
          {locations.map((item) => (
            <Pressable
              key={item}
              accessibilityRole="button"
              onPress={() => {
                setLocation(item);
                setLocationOpen(false);
                setLocationError(false);
              }}
              style={styles.locationOption}
            >
              <Text style={styles.locationOptionText}>{item}</Text>
              <MaterialCommunityIcons
                name={location === item ? 'radiobox-marked' : 'radiobox-blank'}
                size={18}
                color={colors.primary}
              />
            </Pressable>
          ))}
        </View>
      ) : null}
      {locationError ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            setLocation('Site A');
            setLocationOpen(false);
            setLocationError(false);
          }}
          style={styles.recoveryAction}
        >
          <Text style={styles.recoveryText}>Use Site A</Text>
        </Pressable>
      ) : null}

      <Text style={styles.sectionTitle}>Shift details</Text>
      <View style={styles.timeRow}>
        <View style={styles.timeField}>
          <LabeledInput
            label="Clock in"
            value={startTime}
            onChangeText={(value) => {
              setStartTime(value);
              setShiftError('');
            }}
            placeholder="06:30 AM"
            accessibilityHint="Enter the shift start time"
          />
        </View>
        <View style={styles.timeField}>
          <LabeledInput
            label="Clock out"
            value={endTime}
            onChangeText={(value) => {
              setEndTime(value);
              setShiftError('');
            }}
            placeholder="04:00 PM"
            accessibilityHint="Enter the shift end time"
          />
        </View>
      </View>
      {shiftError ? <Text style={styles.errorText}>{shiftError}</Text> : null}
      <LabeledInput
        label="Shift date"
        value={shiftDate}
        onChangeText={setShiftDate}
        placeholder="23 October 2026"
      />

      <Card style={styles.tipCard}>
        <View style={styles.tipIcon}>
          <MaterialCommunityIcons name="information-outline" size={18} color={colors.primary} />
        </View>
        <View style={styles.tipCopy}>
          <Text style={styles.tipTitle}>Before you save</Text>
          <Text style={styles.tipText}>Check the work location and shift times for this machine.</Text>
        </View>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  machineCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.md,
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
    marginTop: 4,
  },
  status: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: space.sm,
    paddingVertical: 6,
    borderRadius: radius.pill,
    backgroundColor: colors.successSoft,
  },
  statusDot: {
    width: 5,
    height: 5,
    borderRadius: radius.pill,
    backgroundColor: colors.success,
  },
  statusText: {
    color: colors.success,
    fontFamily: typography.semibold,
    fontSize: 9,
  },
  sectionTitle: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 14,
    marginTop: space.xl,
    marginBottom: space.md,
  },
  fieldLabel: {
    color: colors.text,
    fontFamily: typography.semibold,
    fontSize: 12,
    marginBottom: space.sm,
  },
  locationField: {
    minHeight: 50,
    paddingHorizontal: space.md,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  locationFieldError: {
    borderColor: colors.error,
    backgroundColor: colors.errorSoft,
  },
  locationLeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
  },
  locationText: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 12,
  },
  locationSelected: {
    color: colors.ink,
    fontFamily: typography.semibold,
  },
  errorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: space.sm,
  },
  errorText: {
    color: colors.error,
    fontFamily: typography.semibold,
    fontSize: 10,
    marginTop: -space.xs,
    marginBottom: space.md,
  },
  locationOptions: {
    marginTop: space.sm,
    paddingHorizontal: space.md,
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  locationOption: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  locationOptionText: {
    color: colors.text,
    fontFamily: typography.semibold,
    fontSize: 12,
  },
  recoveryAction: {
    minHeight: 44,
    alignSelf: 'flex-start',
    justifyContent: 'center',
    paddingHorizontal: space.sm,
  },
  recoveryText: {
    color: colors.primary,
    fontFamily: typography.bold,
    fontSize: 11,
  },
  timeRow: {
    flexDirection: 'row',
    gap: space.md,
  },
  timeField: {
    flex: 1,
  },
  tipCard: {
    flexDirection: 'row',
    gap: space.md,
    marginTop: space.sm,
    padding: space.md,
    backgroundColor: colors.warningSoft,
    borderColor: colors.warningSoft,
  },
  tipIcon: {
    width: 32,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.sm,
    backgroundColor: colors.surface,
  },
  tipCopy: {
    flex: 1,
  },
  tipTitle: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 11,
  },
  tipText: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 10,
    lineHeight: 15,
    marginTop: 3,
  },
});
