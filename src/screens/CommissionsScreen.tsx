import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontFamily, Spacing, BorderRadius } from '../constants/theme';
import BalanceCard from '../components/commissions/BalanceCard';
import CommissionTimeline from '../components/commissions/CommissionTimeline';
import BreakdownSection from '../components/commissions/BreakdownSection';
import MonthlyAverageCard from '../components/commissions/MonthlyAverageCard';
import CommissionMilestones from '../components/commissions/CommissionMilestones';

export default function CommissionsScreen() {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
        >
            <LinearGradient
              colors={['rgba(254, 190, 47, 0.20)', 'rgba(254, 190, 47, 0.05)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.backButtonInner}
            >
              <Ionicons name="chevron-back" size={18} color={Colors.gold} />
            </LinearGradient>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Commissions</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <BalanceCard />
        <CommissionTimeline />
        <BreakdownSection />
        <MonthlyAverageCard />
        <CommissionMilestones />

        {/* View Full Commission History button */}
        <TouchableOpacity activeOpacity={0.7} style={styles.historyButtonWrap}>
          <LinearGradient
            colors={['rgba(254, 190, 47, 0.2)', 'rgba(254, 190, 47, 0.05)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.historyButton}
          >
            <Ionicons name="document-text-outline" size={18} color={Colors.gold} />
            <Text style={styles.historyText}>View Full Commission History</Text>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.screenBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  backButtonOuter: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorderLight,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  backButtonInner: {
    width: 35,
    height: 35,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: 'rgba(254, 190, 47, 0.20)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
  },
  headerSpacer: {
    width: 36,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: 100,
  },
  historyButtonWrap: {
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: Spacing.xl,
    borderWidth:1,
    borderColor:'rgba(254, 190, 47, 0.3)'
  },
  historyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(254, 190, 47, 0.20)',
  },
  historyText: {
    fontSize: FontSize.md,
    fontFamily: FontFamily.bold,
    color: Colors.gold,
  },
});
