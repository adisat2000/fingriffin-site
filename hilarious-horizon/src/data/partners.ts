// Outside services the guides and calculators point to.
//
// When an affiliate network approves you, paste your tracking link into `affiliateUrl`.
// Every mention across the site then uses it, is labelled "Paid link", and carries
// rel="sponsored". Until then the site links to the plain homepage and earns nothing.

export interface Partner {
  name: string;
  url: string;
  affiliateUrl: string;
  use: string;
  paidBy: string;
}

export const partners = {
  policybazaar: {
    name: 'Policybazaar',
    url: 'https://www.policybazaar.com/',
    affiliateUrl: '',
    use: 'Compare term and health insurance quotes from several insurers.',
    paidBy: 'Insurers pay it when a policy is sold.',
  },
  bankbazaar: {
    name: 'BankBazaar',
    url: 'https://www.bankbazaar.com/',
    affiliateUrl: '',
    use: 'Compare loan rates and credit cards across lenders.',
    paidBy: 'Banks and lenders pay it for customers it brings.',
  },
  paisabazaar: {
    name: 'Paisabazaar',
    url: 'https://www.paisabazaar.com/',
    affiliateUrl: '',
    use: 'Check your credit score and compare loan offers.',
    paidBy: 'Banks and lenders pay it for customers it brings.',
  },
} satisfies Record<string, Partner>;

export type PartnerId = keyof typeof partners;
export const partnerIds = Object.keys(partners) as [PartnerId, ...PartnerId[]];
export const hasPaidLinks = Object.values(partners).some((p) => p.affiliateUrl !== '');
