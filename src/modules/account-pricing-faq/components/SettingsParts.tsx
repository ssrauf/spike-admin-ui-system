/**
 * SettingsParts — reusable account-settings tab and bordered panel primitives.
 * -----------------------------------------------------------------------------
 * Reference: 018–021, 046–047. [measured] settings card inner padding 30px;
 * tab bar 56px high. Customise spacing here when the account shell changes.
 */
import { Box, Card, Divider, Stack, Tab, Tabs, Typography, type SxProps, type Theme } from '@mui/material';
import { IconBell, IconCreditCard, IconLock, IconUserCircle } from '@/icons';

export type SettingsTab = 'account' | 'notifications' | 'bills' | 'security';

const tabs: Array<{ value: SettingsTab; label: string; icon: React.ReactElement }> = [
  { value: 'account', label: 'Account', icon: <IconUserCircle size={18} stroke={1.7} /> },
  { value: 'notifications', label: 'Notifications', icon: <IconBell size={18} stroke={1.7} /> },
  { value: 'bills', label: 'Bills', icon: <IconCreditCard size={18} stroke={1.7} /> },
  { value: 'security', label: 'Security', icon: <IconLock size={18} stroke={1.7} /> },
];

export const SettingsTabs = ({ value, onChange }: { value: SettingsTab; onChange: (value: SettingsTab) => void }) => (
  <Tabs
    value={value}
    onChange={(_, next: SettingsTab) => onChange(next)}
    variant="standard"
    sx={{ minHeight: 56, px: 0, '& .MuiTabs-indicator': { height: 2 }, '& .MuiTab-root': { minHeight: 56, px: 2, fontSize: '0.875rem', fontWeight: 400, textTransform: 'none' } }}
  >
    {tabs.map((tab) => (
      <Tab key={tab.value} value={tab.value} icon={tab.icon} iconPosition="start" label={tab.label} />
    ))}
  </Tabs>
);

export const SettingsCard = ({ children, sx }: { children: React.ReactNode; sx?: SxProps<Theme> }) => (
  <Card sx={{ boxShadow: 'none', border: 1, borderColor: 'divider', ...sx }}>{children}</Card>
);

export const PanelHeading = ({ title, subtitle, variant = 'h5' }: { title: string; subtitle?: string; variant?: 'h4' | 'h5' }) => (
  <Box>
    <Typography variant={variant} sx={{ mb: subtitle ? 0.5 : 0 }}>{title}</Typography>
    {subtitle && <Typography variant="body1" color="text.secondary">{subtitle}</Typography>}
  </Box>
);

export const PanelDivider = () => <Divider sx={{ my: 2.5 }} />;

export const FieldLabel = ({ children }: { children: React.ReactNode }) => (
  <Typography component="label" variant="body1" sx={{ display: 'block', fontWeight: 600, mb: 0.625 }}>{children}</Typography>
);

export const TwoColumn = ({ children }: { children: React.ReactNode }) => (
  <Stack direction={{ xs: 'column', md: 'row' }} spacing={{ xs: 2, md: 2.5 }} sx={{ '& > *': { flex: 1, minWidth: 0 } }}>{children}</Stack>
);
