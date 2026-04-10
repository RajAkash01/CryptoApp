import React from 'react';
import { ScrollView, View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontFamily, Spacing } from '../constants/theme';
import { getInvestorDetail } from '../data/investorDetailData';
import InvestorInfoSection from '../components/investor-detail/InvestorInfoSection';
import InvestmentOverviewCard from '../components/investor-detail/InvestmentOverviewCard';
import CommissionCard from '../components/investor-detail/CommissionCard';
import InvestmentsList from '../components/investor-detail/InvestmentsList';

type InvestorDetailRouteParams = {
  InvestorDetail: { id: string };
};

export default function InvestorDetailScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<InvestorDetailRouteParams, 'InvestorDetail'>>();
  const data = getInvestorDetail(route.params.id);

  if (!data) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.header}>
          <TouchableOpacity activeOpacity={0.7} onPress={() => navigation.goBack()}>
            <LinearGradient
              colors={['rgba(254, 190, 47, 0.20)', 'rgba(254, 190, 47, 0.05)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.backButtonInner}
            >
              <Ionicons name="chevron-back" size={18} color={Colors.gold} />
            </LinearGradient>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Investor Not Found</Text>
          <View style={styles.headerSpacer} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.goBack()}
        >
            <LinearGradient
              colors={['rgba(254, 190, 47, 0.20)', 'rgba(254, 190, 47, 0.05)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.backButtonInner}
            >
              <Ionicons name="chevron-back" size={18} color={Colors.gold} />
            </LinearGradient>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Investors Detail</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <InvestorInfoSection data={data} />
        <InvestmentOverviewCard data={data} />
        <CommissionCard commission={data.commission} />
        <InvestmentsList investments={data.investments} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.screenBg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  backButtonOuter: {
    width: 42,
    height: 42,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: Colors.cardBorderLight,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  backButtonInner: {
    width: 35,
    height: 35,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: 'rgba(254, 190, 47, 0.20)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    flex: 1,
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
  },
  headerSpacer: {
    width: 36,
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: 100,
  },
});
