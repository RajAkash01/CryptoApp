import React from 'react';
import { ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Colors, Spacing } from '../constants/theme';
import HeaderSection from '../components/home/HeaderSection';
import CommissionBalanceCard from '../components/home/CommissionBalanceCard';
import LifetimeEarningsCard from '../components/home/LifetimeEarningsCard';
import StatsRow from '../components/home/StatsRow';
import TargetMilestones from '../components/home/TargetMilestones';
import QuickActions from '../components/home/QuickActions';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <HeaderSection />
        <CommissionBalanceCard />
        <LifetimeEarningsCard />
        <StatsRow />
        <TargetMilestones />
        <QuickActions />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.screenBg,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: 100,
  },
});
