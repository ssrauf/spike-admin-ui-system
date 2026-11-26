/**
 * <Header /> — Materialm top app bar (70px, same colour as the page background, no shadow).
 * ----------------------------------------------------------------------------
 * Left   hamburger (only < 1280px) + notification bell with a blue dot
 * Right  "Check Pro Template" pill button + 40px profile avatar that opens the profile menu
 *        (My Profile / My Account / My Task + outlined "Logout" button → /materialm/auth/login)
 *
 * Notification and profile are small self-contained pieces in this file (NotificationButton, ProfileMenu).
 * The avatar image is the "materialm.profile.user1" slot (see ../images.ts).
 */
import { useState } from 'react';
import { Box, ButtonBase, Menu } from '@mui/material';
import { IconListCheck, IconMail, IconUser } from '@tabler/icons-react';
import { SolarIcon } from '@/icons';
import ImageSlot from '@/components/shared/ImageSlot';
import { MM, MM_LAYOUT } from '../theme/tokens';
import { MM_BASE, VENDOR_LINKS } from '../config';
import MButton from '../components/shared/MButton';

/** Bell icon button with the small "unread" dot. */
function NotificationButton() {
  return (
    <ButtonBase
      aria-label="Notifications"
      sx={{
        width: 40,
        height: 40,
        borderRadius: '50%',
        color: 'rgba(17, 28, 45, 0.7)',
        position: 'relative',
        '&:hover': { backgroundColor: MM.lightprimary, color: MM.primary },
      }}
    >
      <SolarIcon icon="solar:bell-bing-line-duotone" size={22} />
      <Box sx={{ position: 'absolute', top: 8, right: 8, width: 8, height: 8, borderRadius: '50%', backgroundColor: MM.primary }} />
    </ButtonBase>
  );
}

const PROFILE_LINKS = [
  { label: 'My Profile', Icon: IconUser },
  { label: 'My Account', Icon: IconMail },
  { label: 'My Task', Icon: IconListCheck },
] as const;

/** Avatar button + dropdown (200px wide sheet). */
function ProfileMenu() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  return (
    <>
      <ButtonBase onClick={(e) => setAnchor(e.currentTarget)} aria-label="Profile menu" sx={{ width: 40, height: 40, borderRadius: '50%' }}>
        <ImageSlot id="materialm.profile.user1" width={40} height={40} shape="circle" />
      </ButtonBase>
      <Menu
        anchorEl={anchor}
        open={!!anchor}
        onClose={() => setAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { width: 200, mt: '8px', borderRadius: '12px', boxShadow: '0 5px 5px -3px rgba(0,0,0,.2), 0 8px 10px 1px rgba(0,0,0,.14), 0 3px 14px 2px rgba(0,0,0,.12)' } } }}
        MenuListProps={{ sx: { py: 0 } }}
      >
        <Box>
          {PROFILE_LINKS.map(({ label, Icon }) => (
            <Box key={label} sx={{ display: 'flex', alignItems: 'center', height: 45, px: '16px', cursor: 'pointer', fontSize: 14, '&:hover': { backgroundColor: MM.lightprimary, color: MM.primary } }}>
              <Icon size={20} stroke={1.5} />
              <Box sx={{ pl: '16px' }}>{label}</Box>
            </Box>
          ))}
          <Box sx={{ pt: '16px', pb: '16px', px: '20px', textAlign: 'center' }}>
            <MButton variant="outlined" color="primary" rounded="pill" block to={`${MM_BASE}/auth/login`} onClick={() => setAnchor(null)}>
              Logout
            </MButton>
          </Box>
        </Box>
      </Menu>
    </>
  );
}

export interface HeaderProps {
  onMenuClick: () => void;
  /** Show the hamburger (below 1280px). */
  showMenuButton: boolean;
  top: number;
}

export default function Header({ onMenuClick, showMenuButton, top }: HeaderProps) {
  return (
    <Box
      component="header"
      sx={{
        position: 'sticky',
        top,
        zIndex: 4,
        height: MM_LAYOUT.headerHeight,
        px: '20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: MM.background,
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {showMenuButton && (
          <ButtonBase onClick={onMenuClick} aria-label="Open menu" sx={{ width: 40, height: 40, borderRadius: '50%', color: MM.muted, mr: '4px' }}>
            <SolarIcon icon="solar:hamburger-menu-outline" size={22} />
          </ButtonBase>
        )}
        <NotificationButton />
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <MButton variant="flat" color="primary" rounded="pill" href={VENDOR_LINKS.pro} target="_blank" sx={{ mr: '8px', px: '16px' }}>
          Check Pro Template
        </MButton>
        <ProfileMenu />
      </Box>
    </Box>
  );
}
