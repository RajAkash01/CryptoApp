import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../ui/Card';
import { Colors, FontSize, FontFamily, Spacing } from '../../constants/theme';
import { commissionsData } from '../../data/commissionsData';
import { formatUSD, formatUSDWithDecimals } from '../../utils/formatters';

export default function BreakdownSection() {
  const { breakdown } = commissionsData;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>BREAKDOWN</Text>

      <View style={styles.row}>
        <Card style={styles.statCard}>
          <Text style={styles.label}>One-Time Earned</Text>
          <Text style={styles.value}>{formatUSD(breakdown.oneTimeEarned)}</Text>
        </Card>
        <Card style={styles.statCard}>
          <Text style={styles.label}>Recurring Accrued</Text>
          <Text style={styles.value}>
            {formatUSDWithDecimals(breakdown.recurringAccrued)}
          </Text>
        </Card>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xxl,
  },
  sectionTitle: {
    fontSize: FontSize.caption,
    fontFamily: FontFamily.semibold,
    color: Colors.textGray,
    letterSpacing: 2,
    marginBottom: Spacing.md,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  statCard: {
    flex: 1,
    borderColor: Colors.cardBorderLight,
  },
  label: {
    fontSize: FontSize.caption,
    color: Colors.textGray,
    marginBottom: Spacing.sm,
  },
  value: {
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
  },
});
