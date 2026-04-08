import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../ui/Card';
import { Colors, FontSize, FontFamily, Spacing } from '../../constants/theme';
import { commissionsData } from '../../data/commissionsData';
import { formatUSDWithDecimals } from '../../utils/formatters';

export default function MonthlyAverageCard() {
  const { monthlyAverage } = commissionsData;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>MONTHLY AVERAGE</Text>

      <Card style={styles.card}>
        {/* Top row: Avg Commission / Based on */}
        <View style={styles.topRow}>
          <View style={styles.column}>
            <Text style={styles.label}>Avg Commission / Month</Text>
            <Text style={styles.mainValue}>
              {formatUSDWithDecimals(monthlyAverage.avgCommission)}
            </Text>
          </View>
          <View style={[styles.column, styles.columnRight]}>
            <Text style={styles.label}>Based on</Text>
            <Text style={styles.basedOnValue}>
              {monthlyAverage.basedOnMonths} months
            </Text>
          </View>
        </View>

        {/* Bottom row: Avg One-Time / Avg Recurring */}
        <View style={styles.bottomRow}>
          <View style={styles.column}>
            <Text style={styles.label}>Avg One-Time / mo</Text>
            <Text style={styles.subValue}>
              {formatUSDWithDecimals(monthlyAverage.avgOneTime)}
            </Text>
          </View>
          <View style={[styles.column, styles.columnRight]}>
            <Text style={styles.label}>Avg Recurring / mo</Text>
            <Text style={styles.subValue}>
              {formatUSDWithDecimals(monthlyAverage.avgRecurring)}
            </Text>
          </View>
        </View>
      </Card>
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
  card: {
    borderColor: Colors.cardBorderLight,
  },
  topRow: {
    flexDirection: 'row',
    marginBottom: Spacing.xl,
  },
  bottomRow: {
    flexDirection: 'row',
  },
  column: {
    flex: 1,
  },
  columnRight: {
    alignItems: 'flex-end',
  },
  label: {
    fontSize: FontSize.caption,
    color: Colors.textGray,
    marginBottom: Spacing.xs,
  },
  mainValue: {
    fontSize: FontSize.hero,
    fontFamily: FontFamily.bold,
    color: 'rgba(253, 189, 48, 1)',
  },
  basedOnValue: {
    fontSize: FontSize.lg,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
  },
  subValue: {
    fontSize: FontSize.lg,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
  },
});
