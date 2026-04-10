import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../ui/Card';
import { Colors, FontSize, FontFamily, Spacing } from '../../constants/theme';
import { InvestorDetail } from '../../data/investorDetailData';
import { formatUSD } from '../../utils/formatters';

interface Props {
  data: InvestorDetail;
}

export default function InvestmentOverviewCard({ data }: Props) {

  return (
    <Card style={styles.card}>
      {/* Top row: Invested vs Current */}
      <View style={styles.topRow}>
        <View style={styles.column}>
          <Text style={styles.amountWhite}>
            {formatUSD(data.totalInvested)}
          </Text>
          <Text style={styles.label}>TOTAL INVESTED</Text>
        </View>
        <View style={[styles.column, styles.columnRight]}>
          <Text style={styles.amountGreen}>
            {formatUSD(data.currentValue)}
          </Text>
          <Text style={styles.label}>CURRENT VALUE</Text>
        </View>
      </View>

      {/* Returns row */}
      <View style={styles.returnsRow}>
        <Text style={styles.returnsLabel}>Total Returns</Text>
        <View style={styles.returnsValueRow}>
          <Ionicons name="trending-up" size={14} color={'rgba(0, 214, 106, 1)'} />
          <Text style={styles.returnsValue}>
            +${data.returnAmount.toLocaleString()} (+{data.returnPercent}%)
          </Text>
        </View>
      </View>

      <View style={styles.divider} />

      {/* Wallet & Active Investments */}
      <View style={styles.bottomRow}>
        <View style={styles.column}>
          <Text style={styles.bottomLabel}>WALLET BALANCE</Text>
          <Text style={styles.bottomValue}>${data.walletBalance}</Text>
        </View>
        <View style={[styles.column, styles.columnRight]}>
          <Text style={styles.bottomLabel}>ACTIVE INVESTMENTS</Text>
          <Text style={[styles.bottomValue,{color:Colors.textWhite}]}>{data.activeInvestments}</Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.lg,
  },
  topRow: {
    flexDirection: 'row',
    marginBottom: Spacing.lg,
  },
  column: {
    flex: 1,
  },
  columnRight: {
    alignItems: 'flex-end',
  },
  amountWhite: {
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
    marginBottom: Spacing.xs,
  },
  amountGreen: {
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: 'rgba(0, 214, 106, 1)',
    marginBottom: Spacing.xs,
  },
  label: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.medium,
    color: Colors.textGray,
    letterSpacing: 1.5,
  },
  returnsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  returnsLabel: {
    fontSize: FontSize.body,
    fontFamily: FontFamily.regular,
    color: Colors.textGray,
  },
  returnsValueRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  returnsValue: {
    fontSize: FontSize.body,
    fontFamily: FontFamily.semibold,
    color: Colors.positiveGreen,
  },
  divider: {
    width: '100%',
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.divider,
    marginBottom: Spacing.lg,
  },
  bottomRow: {
    flexDirection: 'row',
  },
  bottomLabel: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.medium,
    color: Colors.textGray,
    letterSpacing: 1.5,
    marginBottom: Spacing.sm,
  },
  bottomValue: {
    fontSize: FontSize.xl,
    fontFamily: FontFamily.bold,
    color: 'rgba(254, 190, 47, 1)',
  },
});
