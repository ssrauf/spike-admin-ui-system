/**
 * Form demo data — labels and values copied from references 064–072.
 * ----------------------------------------------------------------------------
 * Customise text/value fixtures here; layout components intentionally stay
 * presentation-focused so the screenshots remain easy to tune.
 */
export const verticalFields = [
  { label: 'Name', value: 'John Deo' },
  { label: 'Company', value: 'ACME Inc.' },
  { label: 'Email', value: 'john.deo' },
  { label: 'Phone No', value: '412 2150 451' },
] as const;

export const wizardSteps = ['Account', 'Profile', 'Finish'] as const;

export const toolbarLabels = ['Paragraph', 'B', 'I', 'S', '☷', '☰', '❝', '</>', '—', '↶', '↷', '×'] as const;
