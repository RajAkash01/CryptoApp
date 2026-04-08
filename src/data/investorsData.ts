/**
 * Dummy data for the Investors screen.
 * Modify these values to change what appears on the Investors tab.
 */

export type InvestorStatus = 'Active' | 'Dormant' | 'KYC Pending';

export interface Investor {
  id: string;
  name: string;
  joinedDate: string;       // e.g. "15 Mar 2026"
  investedAmount: number;   // in USD
  currentAmount: number;    // in USD
  returnPercent: number;    // e.g. 18 for +18%
  status: InvestorStatus;
}

export const investorsListData: Investor[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    joinedDate: '15 Mar 2026',
    investedAmount: 10000,
    currentAmount: 11800,
    returnPercent: 18,
    status: 'Active',
  },
  {
    id: '2',
    name: 'Amit Kumar',
    joinedDate: '02 Feb 2026',
    investedAmount: 5000,
    currentAmount: 5750,
    returnPercent: 15,
    status: 'Active',
  },
  {
    id: '3',
    name: 'Neha Patel',
    joinedDate: '20 Jan 2026',
    investedAmount: 8000,
    currentAmount: 9520,
    returnPercent: 19,
    status: 'Dormant',
  },
  {
    id: '4',
    name: 'Vikram Gupta',
    joinedDate: '10 Dec 2025',
    investedAmount: 2000,
    currentAmount: 2000,
    returnPercent: 0,
    status: 'KYC Pending',
  },
  {
    id: '5',
    name: 'Sonia Mehta',
    joinedDate: '05 Nov 2025',
    investedAmount: 15000,
    currentAmount: 17250,
    returnPercent: 15,
    status: 'Active',
  },
  {
    id: '6',
    name: 'Rajesh Iyer',
    joinedDate: '22 Oct 2025',
    investedAmount: 3000,
    currentAmount: 3450,
    returnPercent: 15,
    status: 'Active',
  },
  {
    id: '7',
    name: 'Meena Das',
    joinedDate: '18 Sep 2025',
    investedAmount: 7500,
    currentAmount: 8625,
    returnPercent: 15,
    status: 'Active',
  },
  {
    id: '8',
    name: 'Arjun Nair',
    joinedDate: '01 Sep 2025',
    investedAmount: 12000,
    currentAmount: 14400,
    returnPercent: 20,
    status: 'Active',
  },
  {
    id: '9',
    name: 'Deepa Verma',
    joinedDate: '14 Aug 2025',
    investedAmount: 4000,
    currentAmount: 4600,
    returnPercent: 15,
    status: 'Active',
  },
  {
    id: '10',
    name: 'Karan Singh',
    joinedDate: '30 Jul 2025',
    investedAmount: 6000,
    currentAmount: 6900,
    returnPercent: 15,
    status: 'Active',
  },
  {
    id: '11',
    name: 'Tanvi Joshi',
    joinedDate: '12 Jul 2025',
    investedAmount: 9000,
    currentAmount: 10350,
    returnPercent: 15,
    status: 'Active',
  },
  {
    id: '12',
    name: 'Ravi Choudhary',
    joinedDate: '03 Jun 2025',
    investedAmount: 11000,
    currentAmount: 12650,
    returnPercent: 15,
    status: 'Active',
  },
  {
    id: '13',
    name: 'Pooja Reddy',
    joinedDate: '25 May 2025',
    investedAmount: 20000,
    currentAmount: 23000,
    returnPercent: 15,
    status: 'Active',
  },
  {
    id: '14',
    name: 'Suresh Pillai',
    joinedDate: '10 May 2025',
    investedAmount: 3500,
    currentAmount: 3500,
    returnPercent: 0,
    status: 'Dormant',
  },
];

export const filterTabs = ['All', 'Active (13)', 'Dormant (1)'] as const;
