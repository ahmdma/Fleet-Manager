import { MaterialCommunityIcons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { RecordCard } from '../../components/fleet';
import { Card, Screen, ScreenHeader } from '../../components/ui';
import { colors, radius, space, typography } from '../../constants/theme';
import { useFleet } from '../../store/fleet-context';

type WeekFilter = 'This week' | 'Next week';

export default function RecordsScreen() {
  const [week, setWeek] = useState<WeekFilter>('This week');
  const { records } = useFleet();
  const visibleRecords = week === 'This week' ? records : [];

  return (
    <Screen>
      <ScreenHeader
        title="Work records"
        subtitle="Review submitted work by week."
        eyebrow="Task 1 / Review work"
      />
      <View style={styles.segment}>
        {(['This week', 'Next week'] as const).map((item) => {
          const selected = week === item;
          return (
            <Pressable
              key={item}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              onPress={() => setWeek(item)}
              style={[styles.segmentItem, selected ? styles.segmentSelected : null]}
            >
              <Text style={[styles.segmentText, selected ? styles.segmentTextSelected : null]}>
                {item}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Text style={styles.weekRange}>
        {week === 'This week' ? '19–25 October 2026' : '26 Oct–1 Nov 2026'}
      </Text>

      {visibleRecords.length > 0 ? (
        <>
          {visibleRecords.map((record) => (
            <RecordCard
              key={record.id}
              record={record}
              onPress={() => router.push({ pathname: '/records/[recordId]', params: { recordId: record.id } })}
            />
          ))}
          <Text style={styles.countText}>
            {visibleRecords.length} work record{visibleRecords.length === 1 ? '' : 's'}
          </Text>
        </>
      ) : (
        <Card style={styles.emptyCard}>
          <View style={styles.emptyIcon}>
            <MaterialCommunityIcons name="clipboard-text-outline" size={28} color={colors.primary} />
          </View>
          <Text style={styles.emptyTitle}>No records yet</Text>
          <Text style={styles.emptyCopy}>
            Work submitted for next week will show up here.
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={() => setWeek('This week')}
            style={styles.emptyAction}
          >
            <Text style={styles.emptyActionText}>Back to this week</Text>
          </Pressable>
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  segment: {
    flexDirection: 'row',
    gap: space.sm,
    borderRadius: radius.md,
    marginBottom: space.xl,
  },
  segmentItem: {
    flex: 1,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
  },
  segmentSelected: {
    backgroundColor: colors.primary,
  },
  segmentText: {
    color: colors.ink,
    fontFamily: typography.semibold,
    fontSize: 12,
  },
  segmentTextSelected: {
    color: colors.surface,
  },
  weekRange: {
    marginBottom: space.md,
    color: colors.muted,
    fontFamily: typography.semibold,
    fontSize: 10,
    letterSpacing: 0.4,
  },
  countText: {
    marginTop: space.md,
    color: colors.muted,
    fontFamily: typography.semibold,
    fontSize: 11,
  },
  emptyCard: {
    flex: 1,
    minHeight: 300,
    alignItems: 'center',
    justifyContent: 'center',
    padding: space.xl,
    marginTop: space.md,
  },
  emptyIcon: {
    width: 62,
    height: 62,
    borderRadius: radius.pill,
    backgroundColor: colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: space.lg,
  },
  emptyTitle: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 17,
  },
  emptyCopy: {
    maxWidth: 230,
    marginTop: space.sm,
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
  },
  emptyAction: {
    minHeight: 44,
    justifyContent: 'center',
    marginTop: space.md,
    paddingHorizontal: space.md,
  },
  emptyActionText: {
    color: colors.primary,
    fontFamily: typography.bold,
    fontSize: 12,
  },
});
