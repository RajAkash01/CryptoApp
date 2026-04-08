import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../ui/Card';
import { Colors, FontSize, FontFamily, Spacing } from '../../constants/theme';
import { lifetimeEarningsData } from '../../data/homeData';
import { formatINRWithDecimals, formatINR } from '../../utils/formatters';

export default function LifetimeEarningsCard() {
  const data = lifetimeEarningsData;

  return (
    <Card style={styles.card}>
      <Text style={styles.label}>LIFETIME EARNINGS</Text>

      <Text style={styles.mainAmount}>
        {formatINRWithDecimals(data.totalInr)}
      </Text>
      <Text style={styles.usdtText}>
        {data.totalUsdt.toLocaleString()} USDT
      </Text>

      <View style={styles.divider} />

      <View style={styles.row}>
        {data.periods.map((period) => (
          <View key={period.label} style={styles.column}>
            <Text style={styles.periodLabel}>{period.label}</Text>
            <Text style={styles.periodInr}>{formatINR(period.inr)}</Text>
            <Text style={styles.periodUsd}>${period.usd}</Text>
          </View>
        ))}
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: Spacing.lg,
    alignItems: 'center',
     borderWidth:1,
    borderColor:'rgba(52, 56, 68, 0.60)'
    
  },
  label: {
    fontSize: FontSize.sm,
    fontFamily: FontFamily.medium,
    color: Colors.textGray,
    letterSpacing: 2,
    marginBottom: Spacing.md,
  },
  mainAmount: {
    fontSize: FontSize.hero,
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
  periodLabel: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.medium,
    color: Colors.textGray,
    letterSpacing: 1,
    marginBottom: Spacing.xs,
  },
  periodInr: {
    fontSize: FontSize.md,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
  },
  periodUsd: {
    fontSize: FontSize.sm,
    fontFamily: FontFamily.regular,
    color: '#00D66A',
    marginTop: 2,
  },
});
