import { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { Screen } from '../../components/ui';
import { colors, space, typography } from '../../constants/theme';

export default function SavingScreen() {
  const { recordId } = useLocalSearchParams<{ recordId: string }>();

  useEffect(() => {
    if (!recordId) {
      return;
    }

    const timer = setTimeout(() => {
      router.replace({ pathname: '/checkup/saved', params: { recordId } });
    }, 1400);

    return () => clearTimeout(timer);
  }, [recordId]);

  if (!recordId) {
    return (
      <Screen>
        <View style={styles.content}>
          <Text style={styles.title}>Unable to save this shift</Text>
          <Text style={styles.copy}>The work record ID is missing. Return to Today’s work and try again.</Text>
        </View>
      </Screen>
    );
  }

  return (
    <Screen scroll={false}>
      <View style={styles.content}>
        <View style={styles.spinner}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
        <Text style={styles.title}>Saving work record…</Text>
        <Text style={styles.copy}>Please wait while this shift is saved.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.xl,
  },
  spinner: {
    width: 72,
    height: 72,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
    backgroundColor: colors.primarySoft,
    marginBottom: space.lg,
  },
  title: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 19,
    textAlign: 'center',
  },
  copy: {
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: space.sm,
    maxWidth: 270,
  },
});
