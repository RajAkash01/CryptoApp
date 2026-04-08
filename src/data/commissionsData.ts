/**
 * Dummy data for the Commissions screen.
 */

export const commissionsData = {
  availableBalance: {
    inr: 2450.0,
    usdt: 5450,
  },

  totalEarned: {
    currentInr: 32000.80,
    previousInr: 3200.80,  // shown as strikethrough
  },

  withdrawn: {
    inr: 7500.0,
    usd: 750.0,
  },

  timeline: [
    { label: 'Yesterday', amount: 8.42 },
    { label: 'This Month (Mar)', amount: 380.40 },
    { label: 'Last Month (Feb)', amount: 310.20 },
  ],

  breakdown: {
    oneTimeEarned: 1800,
    recurringAccrued: 650.80,
  },

  monthlyAverage: {
    avgCommission: 320.08,
    basedOnMonths: 10,
    avgOneTime: 180.0,
    avgRecurring: 140.08,
  },

  targetMilestones: {
    title: "This Month's Commission",
    amountInr: 27720,
    progressPercent: 14,
    currentValueInr: 172280,
    targetValueInr: 200000,
    milestones: [
      { label: '₹2L', active: false },
      { label: '₹5L', active: false },
      { label: '₹20L', active: true },
      { label: '₹50L', active: false },
      { label: '₹1cr', active: false },
    ],
  },
};
