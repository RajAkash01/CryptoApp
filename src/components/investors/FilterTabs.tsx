import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Colors, FontSize, FontFamily, Spacing, BorderRadius } from '../../constants/theme';

interface Props {
  tabs: readonly string[];
  activeTab: string;
  onTabPress: (tab: string) => void;
}

export default function FilterTabs({ tabs, activeTab, onTabPress }: Props) {
  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const isActive = tab === activeTab;
        return (
          <TouchableOpacity
            key={tab}
            style={[styles.pill, isActive && styles.pillActive]}
            onPress={() => onTabPress(tab)}
            activeOpacity={0.7}
          >
            <Text style={[styles.pillText, isActive && styles.pillTextActive]}>
              {tab}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginBottom: Spacing.xl,
    alignSelf:'center'
  },
  pill: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm + 2,
    borderRadius: 11,
    backgroundColor: Colors.pillBg,
    borderWidth: 1,
    borderColor: Colors.cardBorderLight,
  },
  pillActive: {
    backgroundColor: 'rgba(48, 48, 49, 1)',
    borderColor: 'rgba(254, 190, 47, 0.4)',
    borderWidth:2
  },
  pillText: {
    fontSize: FontSize.body,
    fontFamily: FontFamily.medium,
    color: 'rgba(255, 255, 255, 0.60)',
  },
  pillTextActive: {
    color: Colors.textWhite,
    fontFamily: FontFamily.semibold,
  },
});
