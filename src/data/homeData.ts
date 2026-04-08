/**
 * Dummy data for the Home screen.
 * Modify these values to change what appears on the Home tab.
 */

export const userProfile = {
  name: 'Rahul Kapoor',
  handle: '@rahul_kapoor',
  avatarUrl: null, // Set to image URL or null for default icon
};

export const commissionBalanceData = {
  totalInr: 2450.0,
  totalUsdt: 5450,
  oneTime: {
    currentInr: 129504,
    previousInr: 1502.00, // Shown as strikethrough
  },
  recurring: {
    currentInr: 50616,
    previousInr: 650.60, // Shown as strikethrough
  },
};

export const lifetimeEarningsData = {
  totalInr: 4820.6,
  totalUsdt: 5450,
  periods: [
    { label: 'YESTERDAY', inr: 317010, usd: 8.42 },
    { label: 'THIS MONTH', inr: 317010, usd: 380.4 },
    { label: 'LAST MONTH', inr: 317010, usd: 310.2 },
  ],
};

export const statsData = [
  { value: '12', label: 'INVESTORS' },
  { value: '$48.2K', label: 'TOTAL AUM' },
  { value: '+18%', label: 'CUM. RETURN', isPositive: true },
];

export const targetMilestonesData = {
  title: "This Month's Commission",
  amountInr: 27720,
  progressPercent: 14,
  currentValueInr: 172280,
  targetValueInr: 200000,
  milestones: [
    { label: '₹2L', active: false },
    { label: '₹5L', active: false },
    { label: '₹20L', active: true }, // Currently highlighted
    { label: '₹50L', active: false },
    { label: '₹1cr', active: false },
  ],
};

export const quickActionsData = [
  { id: 'withdraw', label: 'Withdraw', sublabel: 'Transfer to Bank', icon: 'wallet-outline' },
  { id: 'share', label: 'Share', sublabel: 'Invite your client', icon: 'share-social-outline' },
  { id: 'transactions', label: 'Transactions', sublabel: 'View all Transactions', icon: 'swap-horizontal-outline' },
  { id: 'commissions', label: 'Commissions', sublabel: 'View breakdown', icon: 'cash-outline' },
  { id: 'baskets', label: 'Baskets', sublabel: 'Browse all', icon: 'basket-outline' },
  { id: 'calculator', label: 'Calculator', sublabel: 'SIP & Returns', icon: 'calculator-outline' },
];
