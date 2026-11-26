/**
 * Image slots — module: invoice.
 * ----------------------------------------------------------------------------
 * Reference: 013 and 043. The invoice detail card repeats the Spike Admin
 * mark beside the invoice heading; it is deliberately a replaceable slot.
 * Customise: set src to another local asset while preserving the 26×30 display
 * size so the invoice header alignment remains faithful.
 */
import type { ImageSpec } from '@/assets/imageSpec.types';

const images: ImageSpec[] = [
  {
    id: 'invoice.detail.brand-logo',
    kind: 'logo',
    description: 'Blue Spike Admin rocket mark printed in the invoice heading',
    purpose: 'Brands the invoice detail header without coupling the page to a fixed image URL',
    usedIn: ['modules/invoice/components/InvoicePrimitives.tsx'],
    screenshots: ['013', '043'],
    displaySize: { width: 26, height: 30 },
    recommendedSize: { width: 52, height: 60 },
    aspectRatio: '13:15',
    formats: ['svg', 'png'],
    transparent: true,
    notes: 'Keep the mark centered with transparent safe area; shown immediately before “Spike Admin”.',
    suggestedPath: 'public/images/invoice/spike-logo.svg',
    src: '/images/invoice/spike-logo.svg',
    alt: 'Spike Admin logo',
  },
];

export default images;
