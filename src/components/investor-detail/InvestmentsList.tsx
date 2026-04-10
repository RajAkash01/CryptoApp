import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../ui/Card';
import { Colors, FontSize, FontFamily, Spacing, BorderRadius } from '../../constants/theme';
import { InvestmentItem } from '../../data/investorDetailData';

interface Props {
  investments: InvestmentItem[];
}

function InvestmentCard({ item }: { item: InvestmentItem }) {
  return (
    <Card style={styles.investmentCard}>
      {/* Header row: name + badge */}
      <View style={styles.investmentHeader}>
        <View style={styles.investmentInfo}>
          <Text style={styles.basketName}>{item.basketName}</Text>
          <Text style={styles.basketSubtitle}>{item.subtitle}</Text>
        </View>
        <View style={[styles.typeBadge,item.type == 'SIP' ? {borderColor:'rgba(42, 111, 219, 0.4)',backgroundColor:'rgba(42, 111, 219, 0.25)'}:{backgroundColor:'rgba(254, 190, 47, 0.1)'}]}>
          <Text style={[styles.typeBadgeText, item.type === 'SIP' && { color: 'rgba(91, 159, 255, 1)' }]}>{item.type}</Text>
        </View>
      </View>

      {/* Columns row */}
      <View style={styles.columnsRow}>
        {item.columns.map((col) => (
          <View key={col.label} style={styles.metricCol}>
            <Text style={styles.metricLabel}>{col.label}</Text>
            <Text
              style={[
                styles.metricValue,
                col.isGreen && styles.metricValueGreen,
              ]}
            >
              {col.value}
            </Text>
          </View>
        ))}
      </View>
    </Card>
  );
}

export default function InvestmentsList({ investments }: Props) {

  return (
    <View style={styles.container}>
      {/* Section header */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>INVESTMENTS</Text>
        <TouchableOpacity activeOpacity={0.7}>
          <Text style={styles.viewAll}>View All</Text>
        </TouchableOpacity>
      </View>

      {/* Investment cards */}
      {investments.map((item) => (
        <InvestmentCard key={item.id} item={item} />
      ))}

      {/* Download button */}
      <TouchableOpacity style={styles.downloadButton} activeOpacity={0.7}>
        <Ionicons name="download-outline" size={18} color={Colors.gold} />
        <Text style={styles.downloadText}>Download Portfolio Summary</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSize.caption,
    fontFamily: FontFamily.semibold,
    color: Colors.textGray,
    letterSpacing: 2,
  },
  viewAll: {
    fontSize: FontSize.body,
    fontFamily: FontFamily.semibold,
    color: Colors.gold,
  },
  investmentCard: {
    marginBottom: Spacing.md,
  },
  investmentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  investmentInfo: {
    flex: 1,
  },
  basketName: {
    fontSize: FontSize.lg,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
    letterSpacing: 0.2,
  },
  basketSubtitle: {
    fontSize: FontSize.caption,
    fontFamily: FontFamily.regular,
    color: Colors.textGray,
    marginTop: 3,
  },
  typeBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 1,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    borderColor: Colors.gold,
    backgroundColor: 'transparent',
  },
  typeBadgeText: {
    fontSize: FontSize.sm,
    fontFamily: FontFamily.bold,
    color: Colors.gold,
    letterSpacing: 1,
  },
  columnsRow: {
    flexDirection: 'row',
  },
  metricCol: {
    flex: 1,
  },
  metricLabel: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.medium,
    color: Colors.textGray,
    letterSpacing: 1.5,
    marginBottom: Spacing.xs,
  },
  metricValue: {
    fontSize: FontSize.lg,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
  },
  metricValueGreen: {
    color: Colors.positiveGreen,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
    borderColor: Colors.gold,
    backgroundColor: 'transparent',
    marginTop: Spacing.md,
  },
  downloadText: {
    fontSize: FontSize.md,
    fontFamily: FontFamily.bold,
    color: Colors.gold,
  },
});
