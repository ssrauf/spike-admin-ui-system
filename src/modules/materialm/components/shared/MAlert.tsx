/**
 * <MAlert /> — the Materialm / Vuetify `v-alert`.
 * ----------------------------------------------------------------------------
 * variant  'tonal'  12 % colour wash, coloured text (the "Alert Basic" and "Closable" examples)
 *          'flat'   solid colour, white text, leading round status icon (the "Alert Filled" example)
 * color    error | warning | info | success | primary …
 * border   'start' adds the 8px left accent bar (38 % opacity) and the extra left padding
 * title    optional 20px heading line (Closable example)
 * closable shows the × button; the alert hides itself, call `onClose` to react
 *
 * Padding 16px, radius 4px, text 14px — measured on the original (height 52 basic / 60 filled).
 * The status icon is only drawn for the flat variant (as in the original, where `type="error"` adds it).
 */
import { useState, type ReactNode } from 'react';
import { Box, ButtonBase } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { IconAlertCircleFilled, IconCircleCheckFilled, IconCircleXFilled, IconInfoCircleFilled, IconX } from '@tabler/icons-react';
import { MM, type MMColorName } from '../../theme/tokens';

const TYPE_ICON = {
  error: IconCircleXFilled,
  warning: IconAlertCircleFilled,
  info: IconInfoCircleFilled,
  success: IconCircleCheckFilled,
} as const;

export interface MAlertProps {
  color: MMColorName;
  variant?: 'tonal' | 'flat';
  border?: 'start';
  title?: string;
  closable?: boolean;
  /** Draw the status icon (default: only for the flat variant). */
  showIcon?: boolean;
  onClose?: () => void;
  mb?: number;
  children: ReactNode;
}

export default function MAlert({ color, variant = 'tonal', border, title, closable, showIcon, onClose, mb = 0, children }: MAlertProps) {
  const [open, setOpen] = useState(true);
  if (!open) return null;
  const c = MM[color];
  const flat = variant === 'flat';
  const Icon = TYPE_ICON[color as keyof typeof TYPE_ICON];
  const drawIcon = (showIcon ?? flat) && Icon;
  return (
    <Box
      role="alert"
      sx={{
        position: 'relative',
        display: 'flex',
        alignItems: title ? 'flex-start' : 'center',
        gap: '16px',
        mb: `${mb}px`,
        padding: border ? '16px 16px 16px 24px' : '16px',
        borderRadius: '4px',
        overflow: 'hidden',
        fontSize: 14,
        lineHeight: '20px',
        color: flat ? '#fff' : c,
        backgroundColor: flat ? c : alpha(c, 0.12),
      }}
    >
      {border && <Box sx={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 8, backgroundColor: c, opacity: 0.38 }} />}
      {drawIcon && <Icon size={28} style={{ flexShrink: 0 }} />}
      <Box sx={{ flex: 1, minWidth: 0 }}>
        {title && <Box sx={{ fontSize: 20, lineHeight: '28px', fontWeight: 400, letterSpacing: '0.0125em' }}>{title}</Box>}
        {children}
      </Box>
      {closable && (
        <ButtonBase
          aria-label="Close Alert"
          onClick={() => {
            setOpen(false);
            onClose?.();
          }}
          sx={{ width: 32, height: 24, borderRadius: '50%', color: 'inherit', alignSelf: 'flex-start', mt: '-4px', '&:hover': { backgroundColor: alpha(c, 0.08) } }}
        >
          <IconX size={16} />
        </ButtonBase>
      )}
    </Box>
  );
}
