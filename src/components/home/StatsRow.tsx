import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../ui/Card';
import { Colors, FontSize, FontFamily, Spacing } from '../../constants/theme';
import { statsData } from '../../data/homeData';

export default function StatsRow() {
  return (
    <View style={styles.container}>
      {statsData.map((stat) => (
        <Card key={stat.label} style={styles.statCard}>
          <Text
            style={[
              styles.value,
              stat.isPositive && styles.positiveValue,
            ]}
          >
            {stat.value}
          </Text>
          <Text style={styles.label}>{stat.label}</Text>
        </Card>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.xxl,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.sm,
    borderWidth:1,
    borderColor:'rgba(255, 255, 255, 0.06)',
    borderRadius:14
    
  },
  value: {
    fontSize: FontSize.xl,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
    marginBottom: Spacing.xs,
  },
  positiveValue: {
    color: Colors.positiveGreen,
  },
  label: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.medium,
    color: Colors.textGray,
    letterSpacing: 1,
  },
});
