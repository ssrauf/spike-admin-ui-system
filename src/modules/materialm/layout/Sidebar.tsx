/**
 * <Sidebar /> — Materialm left navigation (270px, 15px labels, pill-shaped items).
 * ----------------------------------------------------------------------------
 * Data     ../data/sidebarItems.ts (MATERIALM_MENU)
 * Pieces   NavGroup (section caption) · NavItem (single link) · NavCollapse (expandable group) · UpgradeBox
 *
 * Look (measured on the original)
 *   item      height 42, radius 30, padding 4/14, colour rgba(#111c2d,.8), icon 18px + 13px gap
 *   active    background #e5f5ff, text #00A1FF
 *   caption   14px/500, padding 20 0 12, dashed #e0e6eb line above every caption except the first
 *   child     height 35, 14px, 6px grey dot instead of an icon (dot turns blue on hover/active)
 *   "Pro"     tonal info x-small chip at the right; external items open in a new tab
 *
 * Responsive: ≥1280px permanent drawer; below that a temporary drawer opened by the header hamburger.
 */
import { useState } from 'react';
import { Box, Collapse, Drawer } from '@mui/material';
import { IconChevronDown } from '@tabler/icons-react';
import { Link, useLocation } from 'react-router';
import { SolarIcon } from '@/icons';
import Scrollbar from '@/components/shared/Scrollbar';
import { MATERIALM_MENU, type MaterialmMenuItem } from '../data/sidebarItems';
import { MM, MM_LAYOUT, MM_SIDEBAR_SHADOW } from '../theme/tokens';
import { MM_IMG, VENDOR_LINKS } from '../config';
import MChip from '../components/shared/MChip';
import MButton from '../components/shared/MButton';
import Logo from './Logo';

const rowSx = {
  display: 'flex',
  alignItems: 'center',
  minHeight: 42,
  mb: '4px',
  px: '14px',
  borderRadius: '30px',
  color: 'rgba(17, 28, 45, 0.8)',
  textDecoration: 'none',
  fontSize: 15,
  cursor: 'pointer',
  userSelect: 'none',
  '&:hover': { color: MM.primary },
} as const;

/** Section caption ("Home", "Apps" …). */
function NavGroup({ item, first }: { item: MaterialmMenuItem; first: boolean }) {
  return (
    <Box
      sx={{
        pt: '20px',
        pb: '12px',
        mt: first ? 0 : '20px',
        borderTop: first ? 0 : `1px dashed ${MM.borderColor}`,
        fontSize: 14,
        fontWeight: first ? 600 : 500,
        lineHeight: '16px',
        textTransform: 'capitalize',
        color: MM.textPrimary,
        ...(first ? { pt: 0 } : {}),
        ...(first ? { pt: '20px', mt: 0 } : {}),
      }}
    >
      {item.header}
    </Box>
  );
}

/** Single link row. `level` > 0 renders the dot variant used inside groups. */
function NavItem({ item, level }: { item: MaterialmMenuItem; level: number }) {
  const { pathname } = useLocation();
  const active = !item.external && item.to === pathname;
  const child = level > 0;
  const inner = (
    <>
      {child ? (
        <Box className="dot" sx={{ width: 6, height: 6, borderRadius: '50%', mr: '8px', ml: `${(level - 1) * 8 + 4}px`, backgroundColor: active ? MM.primary : MM.textSecondary, flexShrink: 0 }} />
      ) : (
        item.icon && <SolarIcon icon={item.icon} size={18} sx={{ mr: '13px', flexShrink: 0 }} />
      )}
      <Box sx={{ flex: 1, fontSize: child ? 14 : 15 }}>{item.title}</Box>
      {item.chip && (
        <MChip color="info" size="x-small">
          {item.chip}
        </MChip>
      )}
    </>
  );
  const sx = {
    ...rowSx,
    minHeight: child ? 35 : 42,
    ...(active ? { backgroundColor: MM.lightprimary, color: MM.primary } : {}),
    '&:hover .dot': { backgroundColor: MM.primary },
    '&:hover': { color: MM.primary },
  };
  if (item.external) {
    return (
      <Box component="a" href={item.to} target="_blank" rel="noreferrer" sx={sx}>
        {inner}
      </Box>
    );
  }
  return (
    <Box component={Link} to={item.to ?? '#'} sx={sx}>
      {inner}
    </Box>
  );
}

/** Expandable group; opens automatically when it contains the current page. */
function NavCollapse({ item, level }: { item: MaterialmMenuItem; level: number }) {
  const { pathname } = useLocation();
  const contains = (i: MaterialmMenuItem): boolean => i.to === pathname || !!i.children?.some(contains);
  const [open, setOpen] = useState(contains(item));
  const active = contains(item);
  return (
    <Box>
      <Box
        onClick={() => setOpen((o) => !o)}
        sx={{ ...rowSx, ...(active ? { backgroundColor: MM.lightprimary, color: MM.primary } : {}) }}
        role="button"
        aria-expanded={open}
      >
        {item.icon && <SolarIcon icon={item.icon} size={18} sx={{ mr: '13px', flexShrink: 0 }} />}
        <Box sx={{ flex: 1 }}>{item.title}</Box>
        <IconChevronDown size={16} style={{ transition: 'transform .2s', transform: open ? 'rotate(180deg)' : 'none' }} />
      </Box>
      <Collapse in={open} unmountOnExit>
        {item.children?.map((c, i) => (c.children ? <NavCollapse key={i} item={c} level={level + 1} /> : <NavItem key={i} item={c} level={level + 1} />))}
      </Collapse>
    </Box>
  );
}

/** "Check Pro Version" promo card at the bottom of the menu. */
function UpgradeBox() {
  return (
    <Box sx={{ p: '16px' }}>
      <Box sx={{ mx: '4px', px: '16px', py: '12px', borderRadius: '12px', backgroundColor: MM.lightprimary, display: 'flex', alignItems: 'center' }}>
        <Box>
          <Box sx={{ fontSize: 16, fontWeight: 600, color: MM.heading, mb: '12px', lineHeight: '19.2px' }}>Check Pro Version</Box>
          <MButton variant="flat" color="primary" rounded="pill" href={VENDOR_LINKS.pro} target="_blank" sx={{ px: '20px' }}>
            check
          </MButton>
        </Box>
        <img src={`${MM_IMG}/backgrounds/upgrade.svg`} width={100} height={100} alt="" style={{ padding: '0 8px', marginLeft: 32 }} />
      </Box>
    </Box>
  );
}

function Menu() {
  let seenHeader = false;
  return (
    <Box sx={{ px: '16px' }}>
      {MATERIALM_MENU.map((item, i) => {
        if (item.header) {
          const first = !seenHeader;
          seenHeader = true;
          return <NavGroup key={i} item={item} first={first} />;
        }
        return item.children ? <NavCollapse key={i} item={item} level={0} /> : <NavItem key={i} item={item} level={0} />;
      })}
    </Box>
  );
}

export interface SidebarProps {
  /** true = temporary (mobile) drawer, false = permanent. */
  mobile: boolean;
  open: boolean;
  onClose: () => void;
  /** Distance from the top (72 when the promo bar is visible, else 0). */
  top: number;
}

export default function Sidebar({ mobile, open, onClose, top }: SidebarProps) {
  const content = (
    <Box sx={{ width: MM_LAYOUT.sidebarWidth, height: '100%', backgroundColor: MM.containerBg, display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ px: '16px', py: '20px', flexShrink: 0 }}>
        <Logo />
      </Box>
      <Box sx={{ flex: 1, minHeight: 0 }}>
        <Scrollbar sx={{ height: '100%' }}>
          <Menu />
          <UpgradeBox />
        </Scrollbar>
      </Box>
    </Box>
  );
  if (mobile) {
    return (
      <Drawer open={open} onClose={onClose} PaperProps={{ sx: { width: MM_LAYOUT.sidebarWidth, backgroundColor: MM.containerBg } }}>
        {content}
      </Drawer>
    );
  }
  return (
    <Box
      component="aside"
      sx={{
        position: 'fixed',
        left: 0,
        top,
        bottom: 0,
        width: MM_LAYOUT.sidebarWidth,
        zIndex: 5,
        backgroundColor: MM.containerBg,
        boxShadow: MM_SIDEBAR_SHADOW,
      }}
    >
      {content}
    </Box>
  );
}
