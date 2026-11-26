/**
 * Pricing data — screenshot 017.
 * -----------------------------------------------------------------------------
 * Customise tier names, prices, and feature states here; PricingPage only lays
 * them out. Values and copy are transcribed verbatim from the reference.
 */
export interface PricingFeature {
  label: string;
  included: boolean;
}
export interface PricingTier {
  name: 'SILVER' | 'BRONZE' | 'GOLD';
  price: string;
  suffix?: string;
  imageId: string;
  popular?: boolean;
  features: PricingFeature[];
}
export const pricingTiers: PricingTier[] = [
  {
    name: 'SILVER',
    price: 'Free',
    imageId: 'account-pricing-faq.pricing.silver-medal',
    features: [
      { label: '3 Members', included: true },
      { label: 'Single Device', included: true },
      { label: '50GB Storage', included: false },
      { label: 'Monthly Backups', included: false },
      { label: 'Permissions & workflows', included: false },
    ],
  },
  {
    name: 'BRONZE',
    price: '10.99',
    suffix: '/mo',
    imageId: 'account-pricing-faq.pricing.bronze-medal',
    popular: true,
    features: [
      { label: '5 Members', included: true },
      { label: 'Multiple Device', included: true },
      { label: '80GB Storage', included: true },
      { label: 'Monthly Backups', included: false },
      { label: 'Permissions & workflows', included: false },
    ],
  },
  {
    name: 'GOLD',
    price: '22.99',
    suffix: '/mo',
    imageId: 'account-pricing-faq.pricing.gold-medal',
    features: [
      { label: 'Unlimited Members', included: true },
      { label: 'Multiple Device', included: true },
      { label: '150GB Storage', included: true },
      { label: 'Monthly Backups', included: true },
      { label: 'Permissions & workflows', included: true },
    ],
  },
];
