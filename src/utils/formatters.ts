export function formatINR(amount: number): string {
  if (!Number.isFinite(amount)) {
    return '₹0';
  }

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatCompactINR(amount: number): string {
  if (!Number.isFinite(amount)) {
    return '₹0';
  }

  if (amount >= 10000000) {
    const crores = amount / 10000000;
    return `₹${crores % 1 === 0 ? crores.toFixed(0) : crores.toFixed(2)} Cr`;
  }

  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${lakhs % 1 === 0 ? lakhs.toFixed(0) : lakhs.toFixed(1)} L`;
  }

  return formatINR(amount);
}

export function formatArea(areaSqFt: number): string {
  if (!Number.isFinite(areaSqFt)) {
    return '0 sq. ft.';
  }

  return `${areaSqFt.toLocaleString('en-IN')} sq. ft.`;
}
