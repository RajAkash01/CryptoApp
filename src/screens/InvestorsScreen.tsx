import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontFamily, Spacing } from '../constants/theme';
import { investorsListData, filterTabs } from '../data/investorsData';
import InvestorCard from '../components/investors/InvestorCard';
import SearchBar from '../components/investors/SearchBar';
import FilterTabs from '../components/investors/FilterTabs';

export default function InvestorsScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState<string>(filterTabs[0]);

  const filteredInvestors = useMemo(() => {
    let list = investorsListData;

    if (activeFilter.startsWith('Active')) {
      list = list.filter((i) => i.status === 'Active');
    } else if (activeFilter.startsWith('Dormant')) {
      list = list.filter((i) => i.status === 'Dormant');
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter((i) => i.name.toLowerCase().includes(q));
    }

    return list;
  }, [activeFilter, searchQuery]);

  return (
    <SafeAreaView style={styles.safe}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.7}>
            <LinearGradient
              colors={['rgba(254, 190, 47, 0.20)', 'rgba(254, 190, 47, 0.05)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.backButtonInner}
            >
              <Ionicons name="chevron-back" size={18} color={Colors.gold} />
            </LinearGradient>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>My Investors</Text>
        <View  />
      </View>

      {/* Search + Filters */}
      <View style={styles.filtersContainer}>
        <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
        <FilterTabs
          tabs={filterTabs}
          activeTab={activeFilter}
          onTabPress={setActiveFilter}
        />
      </View>

      {/* Investor list */}
      <FlatList
        data={filteredInvestors}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <InvestorCard investor={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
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
    justifyContent: 'flex-start',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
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
    fontSize: FontSize.xxl,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
    marginLeft:20
  },
  filtersContainer: {
    paddingHorizontal: Spacing.lg,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: 100,
  },
});
