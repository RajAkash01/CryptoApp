import React from 'react';
import { Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontFamily } from '../../constants/theme';

interface Props {
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
}

export default function PlaceholderScreen({ title, icon }: Props) {
  return (
    <SafeAreaView style={styles.container}>
      <Ionicons name={icon} size={64} color={Colors.gold} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>Coming soon</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.screenBg,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
  },
  subtitle: {
    fontSize: FontSize.md,
    color: Colors.textGray,
  },
});
