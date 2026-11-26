/**
 * UI component demo data — labels and examples copied from screenshots 111–120.
 * -----------------------------------------------------------------------------
 * Reference: 111–120
 * [measured] The source demo uses compact 14px body copy, 24px card padding,
 * and the exact labels below. Customise examples here without changing layout.
 */

export type AlertTone = 'error' | 'warning' | 'info' | 'success';

export const alertCopy: Record<AlertTone, string> = {
  error: 'This is an error alert — check it out!',
  warning: 'This is a warning alert — check it out!',
  info: 'This is an info alert — check it out!',
  success: 'This is a success alert — check it out!',
};

export const folderRows = [
  { label: 'Photos', date: 'Jan 9, 2014', icon: 'gallery' as const },
  { label: 'Work', date: 'Jan 7, 2014', icon: 'calendar' as const },
  { label: 'Vacation', date: 'July 20, 2014', icon: 'users' as const },
];

export const avatarSlotIds = [
  'ui-components-a.avatar.person-1',
  'ui-components-a.avatar.person-2',
  'ui-components-a.avatar.person-3',
  'ui-components-a.avatar.person-4',
  'ui-components-a.avatar.person-5',
  'ui-components-a.avatar.person-6',
  'ui-components-a.avatar.person-7',
] as const;

export const chipLabels = [
  'Default Filled',
  'Default Deletable',
  'Primary Filled',
  'Primary Deletable',
  'Secondary Filled',
  'Secondary Deletable',
  'Success Filled',
  'Success Deletable',
  'Warning Filled',
  'Warning Deletable',
  'Error Filled',
  'Error Deletable',
];

export const dialogButtons = [
  { title: 'Simple', label: 'Open Simple Dialog', color: 'primary' as const },
  { title: 'Alert', label: 'Open Alert Dialog', color: 'secondary' as const },
  { title: 'Transition', label: 'Open Transition Dialog', color: 'success' as const },
  { title: 'Form', label: 'Open Form Dialog', color: 'warning' as const },
  { title: 'Full screen', label: 'Open Fullscreen Dialog', color: 'error' as const },
  { title: 'Max width', label: 'Open Maxwidth Dialog', color: 'primary' as const },
];
