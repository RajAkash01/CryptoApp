import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Card from '../ui/Card';
import { Colors, FontSize, FontFamily, Spacing, BorderRadius } from '../../constants/theme';
import { commissionsData } from '../../data/commissionsData';
import { formatINRWithDecimals } from '../../utils/formatters';

export default function BalanceCard() {
  const { availableBalance, totalEarned, withdrawn } = commissionsData;

  return (
    <Card style={styles.card}>
      {/* Available Balance header label with lines */}
      <View style={styles.labelRow}>
        <View style={styles.labelLine} />
        <Text style={styles.label}>AVAILABLE BALANCE</Text>
        <View style={styles.labelLine} />
      </View>

      {/* Main balance */}
      <Text style={styles.mainAmount}>
        {formatINRWithDecimals(availableBalance.inr)}
      </Text>
      <Text style={styles.usdtText}>
        {availableBalance.usdt.toLocaleString()} USDT
      </Text>

      {/* Withdraw button */}
      <TouchableOpacity style={styles.withdrawButton} activeOpacity={0.7}>
        <Text style={styles.withdrawText}>Withdraw to Bank</Text>
      </TouchableOpacity>

      {/* Add to investor app link */}
      <TouchableOpacity activeOpacity={0.7}>
        <Text style={styles.addLink}>Add to your Investor App</Text>
      </TouchableOpacity>

      <View style={styles.divider} />

      {/* Total Earned / Withdrawn row */}
      <View style={styles.earningsRow}>
        <View style={styles.column}>
          <Text style={styles.earningsLabel}>Total Earned (Lifetime)</Text>
          <Text style={styles.earningsValueGold}>
            {formatINRWithDecimals(totalEarned.currentInr)}
          </Text>
          <Text style={styles.earningsStrike}>
            {formatINRWithDecimals(totalEarned.previousInr)}
          </Text>
        </View>
        <View style={[styles.column, styles.columnRight]}>
          <Text style={styles.earningsLabel}>Withdrawn</Text>
          <Text style={styles.earningsValueWhite}>
            {formatINRWithDecimals(withdrawn.inr)}
          </Text>
          <Text style={styles.earningsSubtext}>
            ${withdrawn.usd.toFixed(2)}
          </Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.xxl,
    alignItems: 'center',
    borderColor: Colors.cardBorderLight,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: Spacing.md,
    gap: Spacing.sm,
  },
  labelLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.divider,
  },
  label: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.medium,
    color: Colors.textGray,
    letterSpacing: 2,
  },
  mainAmount: {
    fontSize: FontSize.heroLg,
    fontFamily: FontFamily.bold,
    color: 'rgba(253, 217, 144, 1)',
    letterSpacing: 0.5,
  },
  usdtText: {
    fontSize: FontSize.body,
    color: 'rgba(255, 255, 255, 0.7)',
    marginTop: 2,
    marginBottom: Spacing.lg,
  },
  withdrawButton: {
    width: '100%',
    paddingVertical: Spacing.md,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#FEBE2F',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  withdrawText: {
    fontSize: FontSize.md,
    fontFamily: FontFamily.semibold,
    color: Colors.textLight,
  },
  addLink: {
    fontSize: FontSize.caption,
    color: Colors.textGray,
    marginBottom: Spacing.lg,
  },
  divider: {
    width: '100%',
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.divider,
    marginBottom: Spacing.lg,
  },
  earningsRow: {
    flexDirection: 'row',
    width: '100%',
  },
  column: {
    flex: 1,
  },
  columnRight: {
    alignItems: 'flex-end',
  },
  earningsLabel: {
    fontSize: FontSize.caption,
    color: Colors.textGray,
    marginBottom: Spacing.xs,
  },
  earningsValueGold: {
    fontSize: FontSize.xl,
    fontFamily: FontFamily.bold,
    color: '#00D66A',
  },
  earningsStrike: {
    fontSize: FontSize.caption,
    color: Colors.positiveGreen,
    textDecorationLine: 'line-through',
    marginTop: 2,
  },
  earningsValueWhite: {
    fontSize: FontSize.xl,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
  },
  earningsSubtext: {
    fontSize: FontSize.caption,
    color: Colors.textGray,
    marginTop: 2,
  },
});
