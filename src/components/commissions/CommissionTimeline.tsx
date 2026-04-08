import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../ui/Card';
import { Colors, FontSize, FontFamily, Spacing } from '../../constants/theme';
import { commissionsData } from '../../data/commissionsData';

export default function CommissionTimeline() {
  const { timeline } = commissionsData;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>COMMISSION TIMELINE</Text>

      <Card style={styles.card}>
        {timeline.map((item, index) => (
          <View key={item.label}>
            <View style={styles.row}>
              <Text style={styles.periodLabel}>{item.label}</Text>
              <Text style={styles.periodAmount}>
                +${item.amount.toFixed(2)}
              </Text>
            </View>
            {index < timeline.length - 1 && <View style={styles.divider} />}
          </View>
        ))}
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
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
  },
  periodLabel: {
    fontSize: FontSize.md,
    fontFamily: FontFamily.medium,
    color: Colors.textWhite,
  },
  periodAmount: {
    fontSize: FontSize.md,
    fontFamily: FontFamily.bold,
    color: Colors.positiveGreen,
  },
  divider: {
    width: '100%',
    height: StyleSheet.hairlineWidth,
    backgroundColor: Colors.divider,
  },
});
