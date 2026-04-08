/**
 * Dummy data for the Investor Detail screen.
 */

export interface InvestmentItem {
  id: string;
  basketName: string;
  subtitle: string;
  type: 'LUMPSUM' | 'SIP';
  columns: { label: string; value: string; isGreen?: boolean }[];
}

export const investorDetailData = {
  name: 'Priya Sharma',
  joinedDate: '15 Mar 2024',
  kycStatus: 'KYC Verified' as const,

  totalInvested: 10000,
  currentValue: 11800,
  returnAmount: 1800,
  returnPercent: 18,
  walletBalance: '1,250.00 USDT',
  activeInvestments: 2,

  commission: {
    totalEarned: 245.80,
    oneTimeEarned: 200.00,
    recurringMonthly: 15.27,
    recurringAccrued: 45.80,
    remainingTerm: '9 months',
    projectedRecurring: 137.43,
  },

  investments: [
    {
      id: '1',
      basketName: 'Basket Alpha',
      subtitle: 'Premium Gold Investment',
      type: 'LUMPSUM' as const,
      columns: [
        { label: 'INVESTED', value: '$7,000' },
        { label: 'CURRENT', value: '$8,260', isGreen: true },
        { label: 'MATURITY', value: '9 mo' },
      ],
    },
    {
      id: '2',
      basketName: 'Basket Alpha',
      subtitle: 'Systematic Investment Plan',
      type: 'SIP' as const,
      columns: [
        { label: 'MONTHLY', value: '$500' },
        { label: 'TOTAL IN', value: '$500' },
        { label: 'MATURITY', value: '11 mo' },
      ],
    },
  ] as InvestmentItem[],
};
