import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontFamily, Spacing } from '../../constants/theme';
import { userProfile } from '../../data/homeData';

export default function HeaderSection() {
  return (
    <View style={styles.container}>
      <View style={styles.left}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={16} color={'#FEBE2F'} />
        </View>
        <View>
          <Text style={styles.greeting}>Hi, {userProfile.name}</Text>
          <Text style={styles.handle}>{userProfile.handle}</Text>
        </View>
      </View>
      <TouchableOpacity activeOpacity={0.7}>
        <LinearGradient
          colors={['rgba(254, 190, 47, 0.20)', 'rgba(254, 190, 47, 0.05)']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.bellContainer}
        >
          <Ionicons name="notifications-outline" size={16} color={Colors.gold} />
          <View style={styles.redDot} />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    marginBottom: Spacing.lg,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.md,
  },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: Colors.cardBg,
    borderWidth: 1,
    borderColor: '#50401C',
    justifyContent: 'center',
    alignItems: 'center',
  },
  greeting: {
    fontSize: FontSize.lg,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
    letterSpacing: 0.2,
  },
  handle: {
    fontSize: FontSize.caption,
    fontFamily: FontFamily.regular,
    color: Colors.textGray,
    marginTop: 1,
  },
  redDot: {
    position: 'absolute',
    top: 6,
    right: 6,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30',
  },
  bellContainer: {
    width: 38,
    height: 38,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorderLight,
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
});
