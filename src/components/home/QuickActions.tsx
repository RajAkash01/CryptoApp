import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontFamily, Spacing, BorderRadius } from '../../constants/theme';
import { quickActionsData } from '../../data/homeData';

export default function QuickActions() {
  const navigation = useNavigation<any>();

  const handlePress = (id: string) => {
    if (id === 'commissions') {
      navigation.navigate('Commissions');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>QUICK ACTIONS</Text>
      <View style={styles.grid}>
        {quickActionsData.map((action) => (
          <TouchableOpacity
            key={action.id}
            style={styles.actionItem}
            activeOpacity={0.7}
            onPress={() => handlePress(action.id)}
          >
            <LinearGradient
              colors={['#1A1A1C', '#141414', '#1A1A1C']}
              style={styles.iconOuter}
            >
              <LinearGradient
                colors={['rgba(254, 190, 47, 0.20)', 'rgba(254, 190, 47, 0.05)']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.iconCircle}
              >
                <Ionicons
                  name={action.icon as keyof typeof Ionicons.glyphMap}
                  size={20}
                  color={Colors.gold}
                />
              </LinearGradient>
            <Text style={styles.actionLabel}>{action.label}</Text>
            <Text style={styles.actionSublabel}>{action.sublabel}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    fontSize: FontSize.caption,
    fontFamily: FontFamily.semibold,
    color: Colors.textGray,
    letterSpacing: 2,
    marginBottom: Spacing.lg,
    textAlign: 'left',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: Spacing.xxl,
  },
  actionItem: {
    width: '31%',
    alignItems: 'center',
  },
  iconOuter: {
    width: 110,
    height: 100,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.cardBorderLight,
    overflow: 'hidden',
  },
  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(254, 190, 47, 0.20)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionLabel: {
    fontSize: FontSize.body,
    fontFamily: FontFamily.semibold,
    color: Colors.textWhite,
    textAlign: 'center',
    marginBottom: 2,
    marginTop:5
  },
  actionSublabel: {
    fontSize: FontSize.xs,
    fontFamily: FontFamily.regular,
    color: Colors.textDarkGray,
    textAlign: 'center',
    lineHeight: 13,
  },
});
