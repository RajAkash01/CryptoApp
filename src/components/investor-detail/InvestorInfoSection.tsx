import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { Colors, FontSize, FontFamily, Spacing, BorderRadius } from '../../constants/theme';
import { InvestorDetail } from '../../data/investorDetailData';

interface Props {
  data: InvestorDetail;
}

function getStatusColors(status: string) {
  if (status === 'Dormant') {
    return {
      bg: 'rgba(255, 59, 48, 0.08)',
      border: 'rgba(255, 59, 48, 0.19)',
      text: 'rgba(255, 59, 48, 1)',
    };
  }
  if (status === 'KYC Pending') {
    return {
      bg: 'rgba(254, 190, 47, 0.15)',
      border: 'rgba(254, 190, 47, 0.3)',
      text: 'rgba(254, 190, 47, 1)',
    };
  }
  // Active / KYC Verified / default
  return {
    bg: 'rgba(0, 214, 106, 0.15)',
    border: 'rgba(0, 214, 106, 0.3)',
    text: 'rgba(0, 214, 106, 1)',
  };
}

export default function InvestorInfoSection({ data }: Props) {
  const statusColors = getStatusColors(data.kycStatus);

  return (
    <View style={styles.container}>
      {/* Name row */}
      <View style={styles.nameRow}>
        <View>
          <Text style={styles.name}>{data.name}</Text>
          <Text style={styles.joined}>Joined {data.joinedDate}</Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor: statusColors.bg,
              borderColor: statusColors.border,
            },
          ]}
        >
          <Text style={[styles.statusText, { color: statusColors.text }]}>
            {data.kycStatus}
          </Text>
        </View>
      </View>

      {/* Action buttons */}
      <View style={styles.actionsRow}>
        <TouchableOpacity style={styles.actionButtonWrap} activeOpacity={0.7}>
          <LinearGradient
            colors={['rgba(254, 190, 47, 0.2)', 'rgba(254, 190, 47, 0.05)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.actionButton}
          >
            <Ionicons name="call-outline" size={16} color={Colors.gold} />
            <Text style={styles.actionText}>Call Investor</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButtonWrap} activeOpacity={0.7}>
          <LinearGradient
            colors={['rgba(254, 190, 47, 0.2)', 'rgba(254, 190, 47, 0.05)']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.actionButton}
          >
            <Ionicons name="chatbubble-outline" size={16} color={Colors.gold} />
            <Text style={styles.actionText}>Message</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: Spacing.lg,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  name: {
    fontSize: FontSize.xl,
    fontFamily: FontFamily.bold,
    color: Colors.textWhite,
    letterSpacing: 0.2,
  },
  joined: {
    fontSize: FontSize.caption,
    fontFamily: FontFamily.regular,
    color: Colors.textGray,
    marginTop: 3,
  },
  statusBadge: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs + 1,
    borderRadius: BorderRadius.pill,
    borderWidth: 1,
  },
  statusText: {
    fontSize: FontSize.sm,
    fontFamily: FontFamily.semibold,
  },
  actionsRow: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  actionButtonWrap: {
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    paddingVertical: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(254, 190, 47, 0.20)',
  },
  actionText: {
    fontSize: FontSize.body,
    fontFamily: FontFamily.semibold,
    color: Colors.gold,
  },
});
