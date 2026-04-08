/**
 * Currency and number formatting utilities.
 * Uses Indian locale for INR formatting (lakhs, crores).
 */

export function formatINR(amount: number): string {
  return '₹' + new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatINRWithDecimals(amount: number, decimals: number = 2): string {
  return '₹' + new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

export function formatUSD(amount: number): string {
  return '$' + new Intl.NumberFormat('en-US', {
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatUSDWithDecimals(amount: number): string {
  return '$' + new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function abbreviateINR(amount: number): string {
  if (amount >= 10000000) return '₹' + (amount / 10000000).toFixed(0) + 'cr';
  if (amount >= 100000) return '₹' + (amount / 100000).toFixed(0) + 'L';
  if (amount >= 1000) return '₹' + (amount / 1000).toFixed(0) + 'K';
  return '₹' + amount;
}
