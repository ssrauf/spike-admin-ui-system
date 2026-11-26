/**
 * <MChip /> — the Materialm / Vuetify `v-chip` (pill label).
 * ----------------------------------------------------------------------------
 * variant  'tonal' (default; 12 % colour wash + coloured text) | 'flat' (solid colour, white text)
 * size     'x-small' h20 · 10px · pad 8   (sidebar "Pro", table status)
 *          'small'   h26 · 12px · pad 10  (blog chips, earning-report change)
 *          'default' h32 · 14px · pad 12
 * Pass `bg` / `fg` to override colours (e.g. grey100 background on blog category chips).
 *
 *   <MChip color="info" size="x-small">Pro</MChip>
 *   <MChip color="success" size="small" icon={<IconArrowUp size={12}/>}>16.3%</MChip>
 */
import type { ReactNode } from 'react';
import { Box, type SxProps, type Theme } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { MM, type MMColorName } from '../../theme/tokens';

type ChipSize = 'x-small' | 'small' | 'default';
const SIZES: Record<ChipSize, { h: number; fs: number; px: number }> = {
  'x-small': { h: 20, fs: 10, px: 8 },
  small: { h: 26, fs: 12, px: 10 },
  default: { h: 32, fs: 14, px: 12 },
};

export interface MChipProps {
  color?: MMColorName;
  variant?: 'tonal' | 'flat';
  size?: ChipSize;
  /** Leading icon element. */
  icon?: ReactNode;
  /** Background override (CSS colour). */
  bg?: string;
  /** Text colour override (CSS colour). */
  fg?: string;
  fontWeight?: number;
  children: ReactNode;
  sx?: SxProps<Theme>;
}

export default function MChip({ color, variant = 'tonal', size = 'default', icon, bg, fg, fontWeight = 400, children, sx }: MChipProps) {
  const s = SIZES[size];
  const c = color ? MM[color] : '#000';
  const background = bg ?? (variant === 'flat' ? c : alpha(c, 0.12));
  const text = fg ?? (variant === 'flat' ? '#fff' : color ? c : 'rgba(0,0,0,.87)');
  return (
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        height: s.h,
        padding: `0 ${s.px}px`,
        gap: '4px',
        borderRadius: '9999px',
        fontSize: s.fs,
        fontWeight,
        lineHeight: 1.5,
        whiteSpace: 'nowrap',
        backgroundColor: background,
        color: text,
        ...(sx as object),
      }}
    >
      {icon}
      {children}
    </Box>
  );
}
