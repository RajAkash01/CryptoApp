import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../ui/Card';
import { Colors, FontSize, FontFamily, Spacing } from '../../constants/theme';
import { commissionBalanceData } from '../../data/homeData';
import { formatINRWithDecimals, formatINR } from '../../utils/formatters';

export default function CommissionBalanceCard() {
  const data = commissionBalanceData;

  return (
    <Card style={styles.card}>
      <Text style={styles.label}>COMMISSION BALANCE</Text>

      <Text style={styles.mainAmount}>
        {formatINRWithDecimals(data.totalInr)}
      </Text>
      <Text style={styles.usdtText}>
        {data.totalUsdt.toLocaleString()} USDT
      </Text>

      <View style={styles.divider} />

      <View style={styles.row}>
        {/* One Time */}
        <View style={styles.column}>
          <Text style={styles.typeLabel}>ONE TIME</Text>
          <Text style={styles.typeValue}>
            {formatINR(data.oneTime.currentInr)}
          </Text>
          <Text style={styles.strikeValue}>
            {formatINRWithDecimals(data.oneTime.previousInr)}
          </Text>
        </View>

        {/* Recurring */}
        <View style={styles.column}>
          <Text style={styles.typeLabel}>RECURRING</Text>
          <Text style={styles.typeValue}>
            {formatINR(data.recurring.currentInr)}
          </Text>
          <Text style={styles.strikeValue}>
            {formatINRWithDecimals(data.recurring.previousInr)}
          </Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.lg,
    alignItems: 'center',
    borderWidth:1,
    borderColor:'rgba(254, 190, 47, 0.20)'
  },
  label: {
    fontSize: FontSize.sm,
    fontFamily: FontFamily.medium,
    color: Colors.textGray,
    letterSpacing: 2,
    marginBottom: Spacing.md,
  },
  mainAmount: {
    fontSize: FontSize.heroLg,
    fontFamily: FontFamily.bold,
    color: '#FDD990',
    letterSpacing: 0.5,
  },
  usdtText: {
    fontSize: FontSize.body,
    fontFamily: FontFamily.regular,
    color: Colors.textWhite,
    marginTop: 2,
    marginBottom: Spacing.sm,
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
  },
  column: {
    flex: 1,
    alignItems: 'center',
  },
  typeLabel: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.medium,
    color: Colors.textGray,
    letterSpacing: 1.5,
    marginBottom: Spacing.xs,
  },
  typeValue: {
    fontSize: FontSize.xl,
    fontFamily: FontFamily.bold,
    color: '#00D66A',
  },
  strikeValue: {
    fontSize: FontSize.sm,
    fontFamily: FontFamily.regular,
    color: '#00D66A',
    textDecorationLine: 'line-through',
    marginTop: 2,
  },
});
