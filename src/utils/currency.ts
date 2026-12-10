import { Currency, ShippingZone } from '../types/rawx';

export function formatPrice(
  priceBDT: number,
  priceUSD: number,
  currency: Currency
): string {
  if (currency === 'BDT') {
    return `৳${priceBDT.toLocaleString('en-US')}`;
  }
  return `$${priceUSD.toFixed(0)}`;
}

export function calculateShipping(
  zone: ShippingZone,
  currency: Currency,
  subtotalBDT: number
): number {
  if (subtotalBDT === 0) return 0;

  if (zone === 'DHAKA') {
    return currency === 'BDT' ? 120 : 2;
  }
  if (zone === 'NATIONWIDE') {
    return currency === 'BDT' ? 220 : 3;
  }
  return currency === 'BDT' ? 3200 : 28;
}

export function getShippingLabel(zone: ShippingZone): string {
  switch (zone) {
    case 'DHAKA':
      return 'Dhaka Metro Courier (24h)';
    case 'NATIONWIDE':
      return 'Bangladesh Nationwide (48–72h)';
    case 'INTERNATIONAL':
      return 'DHL Express Global (4–6 Days)';
  }
}
