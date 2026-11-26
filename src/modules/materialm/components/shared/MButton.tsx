/**
 * <MButton /> — the Materialm / Vuetify `v-btn`, rebuilt on MUI ButtonBase.
 * ----------------------------------------------------------------------------
 * Variants (same names as Vuetify):
 *   elevated  white surface + soft shadow (Vuetify default when no variant is given)
 *   flat      solid colour, no shadow
 *   tonal     12 % colour wash + coloured text
 *   outlined  1px coloured border
 *   text      coloured text only
 *   plain     coloured text at 62 % opacity
 *
 * Sizes (height / font / side padding — measured on the original):
 *   x-small 24/10/8 · small 32/12/12 · default 40/14/16 · large 48/16/20 · x-large 56/18/24
 * `icon` makes the button square-ish: width = height + 8 with a 50 % radius, exactly like the original
 * (which renders them as slightly wide ellipses) and a 24px glyph.
 *
 * Usage
 *   <MButton variant="flat" color="primary">Save</MButton>
 *   <MButton variant="outlined" color="secondary" size="large" rounded="pill">Cancel</MButton>
 *   <MButton icon color="success" size="small"><IconBell/></MButton>
 *   <MButton to="/materialm/dashboard" block>Go</MButton>          ← react-router link
 *   <MButton href="https://…" target="_blank">External</MButton>
 */
import { forwardRef, type ElementType } from 'react';
import { ButtonBase, type ButtonBaseProps } from '@mui/material';
import { alpha } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router';
import { MM, MM_RADIUS, type MMColorName } from '../../theme/tokens';

export type MButtonVariant = 'elevated' | 'flat' | 'tonal' | 'outlined' | 'text' | 'plain';
export type MButtonSize = 'x-small' | 'small' | 'default' | 'large' | 'x-large';

const SIZES: Record<MButtonSize, { h: number; fs: number; px: number }> = {
  'x-small': { h: 24, fs: 10, px: 8 },
  small: { h: 32, fs: 12, px: 12 },
  default: { h: 40, fs: 14, px: 16 },
  large: { h: 48, fs: 16, px: 20 },
  'x-large': { h: 56, fs: 18, px: 24 },
};

export interface MButtonProps extends Omit<ButtonBaseProps, 'color' | 'size' | 'variant'> {
  variant?: MButtonVariant;
  /** Brand colour. Omit for the neutral Vuetify default (black text on white). */
  color?: MMColorName;
  size?: MButtonSize;
  /** Square icon button (see header comment). */
  icon?: boolean;
  /** 'pill' = fully round ends; a number sets the radius in px. Default 4px. */
  rounded?: 'pill' | number;
  /** Full width. */
  block?: boolean;
  /** react-router target (renders a <Link>). */
  to?: string;
  href?: string;
  target?: string;
}

const MButton = forwardRef<HTMLButtonElement, MButtonProps>(function MButton(
  { variant = 'elevated', color, size = 'default', icon = false, rounded, block = false, to, sx, children, disabled, ...rest },
  ref,
) {
  const s = SIZES[size];
  const base = color ? MM[color] : 'rgba(0, 0, 0, 0.87)';
  const elevatedNeutral = variant === 'elevated' && !color;

  // Colours per variant
  let bg = 'transparent';
  let fg = base;
  let border = 'none';
  let shadow = 'none';
  let opacity = 1;
  switch (variant) {
    case 'elevated':
      bg = color ? MM[color] : '#fff';
      fg = color ? '#fff' : base;
      shadow = '0 3px 1px -2px rgba(0,0,0,.2), 0 2px 2px 0 rgba(0,0,0,.14), 0 1px 5px 0 rgba(0,0,0,.12)';
      break;
    case 'flat':
      bg = color ? MM[color] : '#fff';
      fg = color ? '#fff' : base;
      break;
    case 'tonal':
      bg = alpha(color ? MM[color] : '#000', 0.12);
      break;
    case 'outlined':
      border = `1px solid ${color ? MM[color] : MM.borderColor}`;
      break;
    case 'plain':
      opacity = 0.62;
      break;
    default:
      break;
  }
  if (disabled) {
    fg = 'rgba(0, 0, 0, 0.26)';
    // Vuetify paints a 12% black underlay on disabled solid buttons: white + 12% black = #e0e0e0 (seen in the screenshots).
    if (variant === 'elevated' || variant === 'flat') bg = '#e0e0e0';
    shadow = 'none';
    opacity = 1;
  }
  const linkProps = to ? { component: RouterLink as ElementType, to } : {};

  return (
    <ButtonBase
      ref={ref}
      disabled={disabled}
      {...linkProps}
      {...rest}
      sx={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '8px',
        boxSizing: 'border-box',
        height: s.h,
        minWidth: icon ? s.h + 8 : 64,
        width: icon ? s.h + 8 : block ? '100%' : undefined,
        padding: icon ? 0 : `0 ${s.px}px`,
        fontFamily: 'inherit',
        fontSize: s.fs,
        fontWeight: 500,
        lineHeight: 1.2,
        letterSpacing: 0,
        textTransform: 'capitalize',
        whiteSpace: 'nowrap',
        textDecoration: 'none',
        borderRadius: icon ? '50%' : rounded === 'pill' ? `${MM_RADIUS.pill}px` : `${rounded ?? MM_RADIUS.sm}px`,
        backgroundColor: bg,
        color: fg,
        border,
        boxShadow: shadow,
        opacity,
        overflow: 'hidden',
        // Vuetify hover overlay: 4 % of the current text colour
        '&::before': { content: '""', position: 'absolute', inset: 0, backgroundColor: 'currentColor', opacity: 0, transition: 'opacity .2s' },
        '&:hover::before': { opacity: elevatedNeutral || variant === 'flat' ? 0.08 : 0.04 },
        '&.Mui-focusVisible::before': { opacity: 0.12 },
        '& svg': icon ? { width: 24, height: 24 } : undefined,
        ...(sx as object),
      }}
    >
      {children}
    </ButtonBase>
  );
});

export default MButton;
