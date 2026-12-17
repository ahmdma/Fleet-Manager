import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { Button, FleetLockup, Screen } from '../components/ui';
import { colors, radius, space, typography } from '../constants/theme';

const routePath = 'M 51 194 H 104 Q 124 194 124 174 V 148 Q 124 128 144 128 H 194 Q 214 128 214 108 V 77 Q 214 57 234 57 H 284';

export default function LoginScreen() {
  return (
    <Screen scroll={false} footer={<Button title="Log in" onPress={() => router.replace('/(tabs)/home')} />}>
      <View style={styles.brandRow}>
        <FleetLockup />
        <Text style={styles.time}>9:41</Text>
      </View>
      <View style={styles.hero}>
        <View style={styles.routeGraphic}>
          <Text style={styles.mapLabel}>OPERATIONS</Text>
          <View style={[styles.mapGridLine, styles.gridVerticalOne]} />
          <View style={[styles.mapGridLine, styles.gridVerticalTwo]} />
          <View style={[styles.mapGridLine, styles.gridVerticalThree]} />
          <View style={[styles.mapGridLine, styles.gridVerticalFour]} />
          <View style={[styles.mapGridLine, styles.gridVerticalFive]} />
          <View style={[styles.mapGridLine, styles.gridHorizontalOne]} />
          <View style={[styles.mapGridLine, styles.gridHorizontalTwo]} />
          <View style={[styles.mapGridLine, styles.gridHorizontalThree]} />
          <View style={[styles.mapGridLine, styles.gridHorizontalFour]} />
          <Svg
            width="100%"
            height="100%"
            viewBox="0 0 338 260"
            preserveAspectRatio="none"
            pointerEvents="none"
            style={StyleSheet.absoluteFill}
          >
            <Path
              d={routePath}
              fill="none"
              stroke="#244B88"
              strokeWidth={28}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Path
              d={routePath}
              fill="none"
              stroke="#A8C4FF"
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Circle cx={51} cy={194} r={8} fill="#FFFFFF" />
            <Circle cx={124} cy={148} r={5} fill="#FFFFFF" />
            <Circle cx={284} cy={57} r={10} fill={colors.warning} />
          </Svg>
        </View>
        <Text style={styles.eyebrow}>FLEET OPERATIONS</Text>
        <Text style={styles.title}>Your fleet,{'\n'}in one place.</Text>
        <Text style={styles.subtitle}>
          Review work on site, manage dispatch, and record a shift in a few taps.
        </Text>
      </View>
      <Text style={styles.footerCopy}>Fleet work, clear and together.</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  time: {
    color: colors.ink,
    fontFamily: typography.semibold,
    fontSize: 10,
  },
  hero: {
    flex: 1,
    justifyContent: 'center',
    paddingBottom: space.xl,
    paddingHorizontal: space.sm,
  },
  routeGraphic: {
    height: 260,
    marginBottom: space.section,
    borderRadius: radius.xl,
    backgroundColor: '#142F60',
    overflow: 'hidden',
  },
  mapLabel: {
    position: 'absolute',
    left: '7%',
    top: '9%',
    color: '#B9C9E2',
    fontFamily: typography.bold,
    fontSize: 8,
    letterSpacing: 0.8,
  },
  mapGridLine: {
    position: 'absolute',
    backgroundColor: '#1C3A6B',
  },
  gridVerticalOne: {
    left: '14%',
    top: '17%',
    width: 1,
    height: '67%',
  },
  gridVerticalTwo: {
    left: '31%',
    top: '17%',
    width: 1,
    height: '67%',
  },
  gridVerticalThree: {
    left: '48%',
    top: '17%',
    width: 1,
    height: '67%',
  },
  gridVerticalFour: {
    left: '65%',
    top: '17%',
    width: 1,
    height: '67%',
  },
  gridVerticalFive: {
    left: '82%',
    top: '17%',
    width: 1,
    height: '67%',
  },
  gridHorizontalOne: {
    left: '7%',
    top: '20%',
    width: '86%',
    height: 1,
  },
  gridHorizontalTwo: {
    left: '7%',
    top: '40%',
    width: '86%',
    height: 1,
  },
  gridHorizontalThree: {
    left: '7%',
    top: '60%',
    width: '86%',
    height: 1,
  },
  gridHorizontalFour: {
    left: '7%',
    top: '80%',
    width: '86%',
    height: 1,
  },
  eyebrow: {
    marginBottom: space.sm,
    color: colors.primary,
    fontFamily: typography.bold,
    fontSize: 9,
    letterSpacing: 0.6,
  },
  title: {
    color: colors.ink,
    fontFamily: typography.bold,
    fontSize: 34,
    lineHeight: 42,
  },
  subtitle: {
    marginTop: space.md,
    maxWidth: 320,
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 14,
    lineHeight: 22,
  },
  footerCopy: {
    marginBottom: space.md,
    color: colors.muted,
    fontFamily: typography.regular,
    fontSize: 11,
    textAlign: 'center',
  },
});
