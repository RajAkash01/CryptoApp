import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Card from '../ui/Card';
import { Colors, FontSize, FontFamily, Spacing } from '../../constants/theme';
import { InvestorDetail } from '../../data/investorDetailData';
import { formatUSDWithDecimals } from '../../utils/formatters';

interface Props {
  commission: InvestorDetail['commission'];
}

export default function CommissionCard({ commission }: Props) {
  const c = commission;

  return (
    <Card style={{...styles.card,alignItems:'flex-start'}}>
      {/* Title */}
      <Text style={styles.title}>Your Commission (This Investor)</Text>
     <View style={{alignItems:'center'}}>

    
      <View style={styles.divider} />

      {/* Row 1: Total Earned / One-Time Earned */}
      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.label}>Total Earned</Text>
          <Text style={styles.value}>{formatUSDWithDecimals(c.totalEarned)}</Text>
        </View>
        <View style={[styles.column, styles.columnRight]}>
          <Text style={styles.label}>One-Time Earned</Text>
          <Text style={styles.value}>{formatUSDWithDecimals(c.oneTimeEarned)}</Text>
        </View>
      </View>

      {/* Row 2: Recurring Monthly / Recurring Accrued */}
      <View style={styles.row}>
        <View style={styles.column}>
          <Text style={styles.label}>Recurring (Monthly)</Text>
          <Text style={styles.value}>{formatUSDWithDecimals(c.recurringMonthly)}</Text>
        </View>
        <View style={[styles.column, styles.columnRight]}>
          <Text style={styles.label}>Recurring Accrued</Text>
          <Text style={styles.value}>{formatUSDWithDecimals(c.recurringAccrued)}</Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Projected Remaining Commission label */}
      <LinearGradient
        colors={['rgba(254, 190, 47, 0.2)', 'rgba(254, 190, 47, 0.05)']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.projectedLabelContainer}
      >
        <View style={styles.projectedLabelRow}>
          {/* <View style={styles.projectedLabelLine} /> */}
          <Text style={styles.projectedLabel}>PROJECTED REMAINING COMMISSION</Text>
          {/* <View style={styles.projectedLabelLine} /> */}
        </View>
        {/* Projected row */}
        <View style={styles.row}>
          <View style={styles.column}>
            <Text style={styles.label}>Remaining Term</Text>
            <Text style={styles.value}>{c.remainingTerm}</Text>
          </View>
          <View style={[styles.column, styles.columnRight]}>
            <Text style={styles.label}>Projected Recurring</Text>
            <Text style={styles.valueGold}>{formatUSDWithDecimals(c.projectedRecurring)}</Text>
          </View>
        </View>
      </LinearGradient>
       </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.xxl,
    alignItems: 'center',
  },
  title: {
    fontSize: 17,
    fontFamily: FontFamily.semibold,
    color: 'rgba(254, 190, 47, 1)',
    textAlign: 'left',
    marginBottom: Spacing.xs,
  },
  divider: {
    width: '100%',
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.divider,
    marginVertical: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    width: '100%',
    marginBottom: Spacing.lg,
  },
  column: {
    flex: 1,
  },
  columnRight: {
    alignItems: 'flex-end',
  },
  label: {
    fontSize: FontSize.caption,
    fontFamily: FontFamily.regular,
    color: Colors.textGray,
    marginBottom: Spacing.xs,
  },
  value: {
    fontSize: FontSize.xl,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
  },
  valueGold: {
    fontSize: FontSize.xl,
    fontFamily: FontFamily.bold,
    color: Colors.goldBright,
  },
  projectedLabelContainer: {
    flexDirection: 'column',
    width: '100%',
    marginBottom: Spacing.lg,
    gap: Spacing.md,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
    borderRadius: 8,
    overflow: 'hidden',
  },
  projectedLabelRow: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  projectedLabelLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.divider,
  },
  projectedLabel: {
    fontSize: 12,
    fontFamily: FontFamily.medium,
    color: 'rgba(254, 190, 47, 1)',
    letterSpacing: 1.5,
  },
});
