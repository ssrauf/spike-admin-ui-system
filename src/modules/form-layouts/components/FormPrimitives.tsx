/**
 * FormPrimitives — shared local building blocks for the form-layouts demos.
 * ----------------------------------------------------------------------------
 * Reference: 064–072. [measured] cards use 24px content padding and 56px
 * headers. Standard layout fields are 44px; compact vertical, wizard, and
 * validation fields are 36px. Customise spacing constants or pass compact when
 * a reference uses the compact control.
 */
import { useState, type ReactNode } from 'react';
import { Box, Button, Card, Checkbox, Divider, FormControlLabel, InputAdornment, Stack, Typography } from '@mui/material';
import { CustomTextField } from '@/components/forms/theme-elements';
import { IconCode, IconMail, IconLock, IconPhone, IconUser, IconBuilding, IconMessage } from '@/icons';

const FIELD_GAP = 14; // [measured] 064–072: label/input groups retain a 14px rhythm.

export const FormCard = ({ title, children, footer, sx }: { title: ReactNode; children: ReactNode; footer?: ReactNode; sx?: object }) => (
  <Card sx={{ p: 0, height: '100%', ...sx }}>
    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2.5, py: 1.65, minHeight: 56 }}>
      <Typography variant="h5" sx={{ fontSize: '1.125rem', fontWeight: 600 }}>{title}</Typography>
      <IconCode size={16} stroke={1.8} color="currentColor" />
    </Stack>
    <Divider />
    <Box sx={{ px: 3, pt: 4.25, pb: 3 }}>{children}</Box>
    {footer && <><Divider /><Box sx={{ px: 2.5, py: 1.75 }}>{footer}</Box></>}
  </Card>
);

export const Field = ({ label, value = '', placeholder, type = 'text', helperText, error = false, disabled = false, multiline = false, rows = 3, endText, startIcon, endIcon, readOnly = false, compact = false, expanded = false }: {
  label: string; value?: string; placeholder?: string; type?: string; helperText?: string; error?: boolean; disabled?: boolean; multiline?: boolean; rows?: number; endText?: string; startIcon?: ReactNode; endIcon?: ReactNode; readOnly?: boolean; compact?: boolean; expanded?: boolean;
}) => {
  const [current, setCurrent] = useState(value);
  const startAdornment = startIcon ? <InputAdornment position="start">{startIcon}</InputAdornment> : undefined;
  const endAdornment = endText ? <InputAdornment position="end">{endText}</InputAdornment> : endIcon ? <InputAdornment position="end">{endIcon}</InputAdornment> : undefined;
  return (
    <Stack spacing={1.1} sx={{ mb: (FIELD_GAP + (helperText ? 15 : 0) + (expanded ? 13 : 0)) / 8 }}>
      <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.875rem', lineHeight: 1.25 }}>{label}</Typography>
      <CustomTextField
        fullWidth
        size={compact ? 'small' : undefined}
        type={type}
        value={current}
        onChange={(event) => setCurrent(event.target.value)}
        placeholder={placeholder}
        error={error}
        disabled={disabled}
        multiline={multiline}
        rows={multiline ? rows : undefined}
        helperText={helperText}
        InputProps={{ startAdornment, endAdornment, readOnly }}
      />
    </Stack>
  );
};

export const Actions = ({ cancel = true, primary = 'Submit' }: { cancel?: boolean; primary?: string }) => (
  <Stack direction="row" spacing={1.25}>
    {cancel && <Button size="small" variant="contained" color="error">Cancel</Button>}
    <Button size="small" variant="contained">{primary}</Button>
  </Stack>
);

export const CheckLine = ({ children, checked = false }: { children: ReactNode; checked?: boolean }) => <FormControlLabel control={<Checkbox size="small" checked={checked} />} label={<Typography variant="body2" sx={{ fontSize: '0.875rem' }}>{children}</Typography>} />;

export const FormIcon = ({ kind }: { kind: 'user' | 'mail' | 'lock' | 'phone' | 'building' | 'message' }) => {
  const props = { size: 17, stroke: 1.6, color: 'currentColor' };
  if (kind === 'user') return <IconUser {...props} />;
  if (kind === 'mail') return <IconMail {...props} />;
  if (kind === 'lock') return <IconLock {...props} />;
  if (kind === 'phone') return <IconPhone {...props} />;
  if (kind === 'building') return <IconBuilding {...props} />;
  return <IconMessage {...props} />;
};
