import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Card from '../ui/Card';
import { Colors, FontSize, FontFamily, Spacing, BorderRadius } from '../../constants/theme';
import { targetMilestonesData } from '../../data/homeData';
import { formatINR } from '../../utils/formatters';

function RadioButton({ selected }: { selected: boolean }) {
  return (
    <View style={[radioStyles.outer, selected && radioStyles.outerActive]}>
      {selected && <View style={radioStyles.inner} />}
    </View>
  );
}

const radioStyles = StyleSheet.create({
  outer: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: Colors.textDarkGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  outerActive: {
    borderColor: Colors.gold,
  },
  inner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.gold,
  },
});

export default function TargetMilestones() {
  const data = targetMilestonesData;

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>TARGET MILESTONES</Text>

      <Card style={styles.card}>
        {/* Header row */}
        <View style={styles.headerRow}>
          <Text style={styles.title}>{data.title}</Text>
          <Text style={styles.amount}>{formatINR(data.amountInr)}</Text>
        </View>

        {/* Progress bar */}
        <View style={styles.progressTrack}>
          <View
            style={[
              styles.progressFill,
              { width: `${data.progressPercent}%` },
            ]}
          />
        </View>

        {/* Progress info */}
        <View style={styles.progressInfo}>
          <Text style={styles.progressLabel}>₹0</Text>
          <Text style={styles.progressDetail}>
            {data.progressPercent}% · {formatINR(data.currentValueInr)} to reach{' '}
            {formatINR(data.targetValueInr)}
          </Text>
          <Text style={styles.progressLabel}>₹2L</Text>
        </View>

        {/* Milestone pills with radio buttons and connecting lines */}
        <View style={styles.milestoneRow}>
          {data.milestones.map((m, index) => {
            const activeIndex = data.milestones.findIndex((ms) => ms.active);
            const isBeforeOrActive = index <= activeIndex;

            return (
              <React.Fragment key={m.label}>
                {/* Connecting line before each pill (except the first) */}
                {index > 0 && (
                  <View
                    style={[
                      styles.connectingLine,
                      {
                        backgroundColor: isBeforeOrActive
                          ? Colors.gold
                          : Colors.cardBorderLight,
                      },
                    ]}
                  />
                )}
                <View
                  style={[
                    styles.milestonePill,
                    m.active && styles.milestonePillActive,
                  ]}
                >
                  <RadioButton selected={!!m.active} />
                  <Text
                    style={[
                      styles.milestoneText,
                      m.active && styles.milestoneTextActive,
                    ]}
                  >
                    {m.label}
                  </Text>
                </View>
              </React.Fragment>
            );
          })}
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
  card: {},
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  title: {
    fontSize: FontSize.md,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
  },
  amount: {
    fontSize: FontSize.xl,
    fontFamily: FontFamily.bold,
    color: Colors.goldBright,
  },
  progressTrack: {
    height: 6,
    backgroundColor: Colors.cardBorderLight,
    borderRadius: 3,
    overflow: 'hidden',
    marginBottom: Spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.progressBarGold,
    borderRadius: 3,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.xl,
  },
  progressLabel: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.regular,
    color: Colors.textDarkGray,
  },
  progressDetail: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.regular,
    color: Colors.textDarkGray,
  },
  milestoneRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal:25
  },
  connectingLine: {
    height: 2,
    width: 20,
    borderRadius: 1,
  },
  milestonePill: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    paddingVertical: Spacing.sm - 2,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.screenBg,
    borderWidth: 1,
    borderColor: Colors.cardBorderLight,
  },
  milestonePillActive: {
    borderColor: Colors.gold,
    backgroundColor: Colors.screenBg,
  },
  milestoneText: {
    fontSize: FontSize.sm,
    fontFamily: FontFamily.semibold,
    color: Colors.textGray,
  },
  milestoneTextActive: {
    color: Colors.textWhite,
    fontFamily: FontFamily.bold,
  },
});
