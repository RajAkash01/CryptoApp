/**
 * Dummy data for the Investor Detail screen.
 * Generates detail data from the investor list so the detail screen
 * reflects whichever investor was tapped.
 */

import { Investor, investorsListData } from './investorsData';
import { formatUSD } from '../utils/formatters';

export interface InvestmentItem {
  id: string;
  basketName: string;
  subtitle: string;
  type: 'LUMPSUM' | 'SIP';
  columns: { label: string; value: string; isGreen?: boolean }[];
}

export interface InvestorDetail {
  name: string;
  joinedDate: string;
  kycStatus: 'KYC Verified' | 'KYC Pending' | 'Dormant';

  totalInvested: number;
  currentValue: number;
  returnAmount: number;
  returnPercent: number;
  walletBalance: string;
  activeInvestments: number;

  commission: {
    totalEarned: number;
    oneTimeEarned: number;
    recurringMonthly: number;
    recurringAccrued: number;
    remainingTerm: string;
    projectedRecurring: number;
  };

  investments: InvestmentItem[];
}

function buildDetail(investor: Investor): InvestorDetail {
  const returnAmount = investor.currentAmount - investor.investedAmount;
  const totalEarned = +(investor.investedAmount * 0.0246).toFixed(2);
  const oneTimeEarned = +(totalEarned * 0.8).toFixed(2);
  const recurringAccrued = +(totalEarned - oneTimeEarned).toFixed(2);
  const recurringMonthly = +(recurringAccrued / 3).toFixed(2);
  const lumpsum = Math.round(investor.investedAmount * 0.7);
  const sipMonthly = Math.round(investor.investedAmount * 0.05);

  const kycStatus: InvestorDetail['kycStatus'] =
    investor.status === 'KYC Pending'
      ? 'KYC Pending'
      : investor.status === 'Dormant'
        ? 'Dormant'
        : 'KYC Verified';

  return {
    name: investor.name,
    joinedDate: investor.joinedDate,
    kycStatus,

    totalInvested: investor.investedAmount,
    currentValue: investor.currentAmount,
    returnAmount,
    returnPercent: investor.returnPercent,
    walletBalance: `${(investor.currentAmount * 0.106).toFixed(2)} USDT`,
    activeInvestments: investor.status === 'Active' ? 2 : investor.status === 'Dormant' ? 0 : 1,

    commission: {
      totalEarned,
      oneTimeEarned,
      recurringMonthly,
      recurringAccrued,
      remainingTerm: '9 months',
      projectedRecurring: +(recurringMonthly * 9).toFixed(2),
    },

    investments: [
      {
        id: '1',
        basketName: 'Basket Alpha',
        subtitle: 'Premium Gold Investment',
        type: 'LUMPSUM',
        columns: [
          { label: 'INVESTED', value: formatUSD(lumpsum) },
          { label: 'CURRENT', value: formatUSD(Math.round(lumpsum * (1 + investor.returnPercent / 100))), isGreen: true },
          { label: 'MATURITY', value: '9 mo' },
        ],
      },
      {
        id: '2',
        basketName: 'Basket Alpha',
        subtitle: 'Systematic Investment Plan',
        type: 'SIP',
        columns: [
          { label: 'MONTHLY', value: formatUSD(sipMonthly) },
          { label: 'TOTAL IN', value: formatUSD(sipMonthly) },
          { label: 'MATURITY', value: '11 mo' },
        ],
      },
    ],
  };
}

export function getInvestorDetail(id: string): InvestorDetail | undefined {
  const investor = investorsListData.find((i) => i.id === id);
  if (!investor) return undefined;
  return buildDetail(investor);
}
