import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Colors, FontSize, FontFamily, Spacing, BorderRadius } from '../../constants/theme';
import { Investor } from '../../data/investorsData';
import { formatUSD } from '../../utils/formatters';

interface Props {
  investor: Investor;
}

function getStatusStyle(status: Investor['status']) {
  switch (status) {
    case 'Active':
      return {
        bg: 'rgba(0, 214, 106, 0.15)',
        border: 'rgba(0, 214, 106, 0.3)',
        text: 'rgba(0, 214, 106, 1)',
      };
    case 'Dormant':
      return {
        bg: 'rgba(255, 59, 48, 0.08)',
        border: 'rgba(255, 59, 48, 0.19)',
        text: 'rgba(255, 59, 48, 1)',
      };
    case 'KYC Pending':
      return {
        bg: 'rgba(254, 190, 47, 0.15)',
        border: 'rgba(254, 190, 47, 0.3)',
        text: 'rgba(254, 190, 47, 1)',
      };
  }
}

export default function InvestorCard({ investor }: Props) {
  const statusColors = getStatusStyle(investor.status);
  const navigation = useNavigation<any>();

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => navigation.navigate('InvestorDetail', { id: investor.id })}
    >
      <LinearGradient
        colors={Colors.cardGradientColors}
        locations={Colors.cardGradientLocations}
        style={styles.card}
      >
        {/* Top row: Name + Status badge */}
        <View style={styles.topRow}>
          <View>
            <Text style={styles.name}>{investor.name}</Text>
            <Text style={styles.joined}>Joined {investor.joinedDate}</Text>
          </View>
          <View
            style={[
              styles.badge,
              {
                backgroundColor: statusColors.bg,
                borderColor: statusColors.border,
              },
            ]}
          >
            <Text style={[styles.badgeText, { color: statusColors.text }]}>
              {investor.status}
            </Text>
          </View>
        </View>

        {/* Bottom row: Invested / Current / Return */}
        <View style={styles.bottomRow}>
          <View style={styles.metricCol}>
            <Text style={styles.metricLabel}>Invested</Text>
            <Text style={styles.metricValue}>
              {formatUSD(investor.investedAmount)}
            </Text>
          </View>
          <View style={styles.metricCol}>
            <Text style={styles.metricLabel}>Current</Text>
            <Text style={styles.metricValueGold}>
              {formatUSD(investor.currentAmount)}
            </Text>
          </View>
          <View style={[styles.metricCol, styles.metricColRight]}>
            <Text style={styles.metricLabel}>Return</Text>
            <Text
              style={[
                styles.metricValue,
                investor.returnPercent > 0 && styles.positiveReturn,
              ]}
            >
              {investor.returnPercent > 0 ? '+' : ''}
              {investor.returnPercent}%
            </Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.xxl,
    borderWidth: 0.712,
    borderColor: Colors.cardGradientBorder,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.40,
    shadowRadius: 32,
    elevation: 8,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.xl,
  },
  name: {
    fontSize: FontSize.xl,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
    letterSpacing: 0.2,
  },
  joined: {
    fontSize: FontSize.body,
    fontFamily: FontFamily.regular,
    color: Colors.textGray,
    marginTop: 3,
  },
  badge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 1,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
  },
  badgeText: {
    fontSize: FontSize.caption,
    fontFamily: FontFamily.semibold,
  },
  bottomRow: {
    flexDirection: 'row',
  },
  metricCol: {
    flex: 1,
  },
  metricColRight: {
    alignItems: 'flex-end',
  },
  metricLabel: {
    fontSize: FontSize.caption,
    fontFamily: FontFamily.regular,
    color: Colors.textGray,
    marginBottom: Spacing.xs,
  },
  metricValue: {
    fontSize: FontSize.lg,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
  },
  metricValueGold: {
    fontSize: FontSize.lg,
    fontFamily: FontFamily.bold,
    color: '#00D66A',
  },
  positiveReturn: {
    color: '#00D66A',
  },
});
