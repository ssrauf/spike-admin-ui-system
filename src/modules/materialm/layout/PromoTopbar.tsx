/**
 * <PromoTopbar /> — the dark WrapPixel advertisement strip above the original template.
 * ----------------------------------------------------------------------------
 * Contains: WrapPixel logo · Templates / Help / Hire Us links · "CHECKOUT PRO VERSION" gradient label ·
 * "Live Preview" dropdown (6 framework previews) · purple "Get Pro" · lime "All Access Pass".
 * Height 72px, gradient #0F0533 → #1B0A5C, sticky at the top (z-index 15).
 *
 * It is vendor marketing, so it is hidden by default — flip SHOW_PROMO_TOPBAR in ../config.ts to
 * reproduce the original screenshots exactly. Edit VENDOR_LINKS there to point it elsewhere
 * (or delete this file together with its use in MaterialmLayout).
 */
import { useState } from 'react';
import { Box, Menu, MenuItem } from '@mui/material';
import { IconChevronDown } from '@tabler/icons-react';
import { SolarIcon } from '@/icons';
import { MM_IMG, VENDOR_LINKS } from '../config';
import MButton from '../components/shared/MButton';

const LINKS = [
  { text: 'Templates', icon: 'solar:window-frame-linear', url: VENDOR_LINKS.templates },
  { text: 'Help', icon: 'solar:question-circle-linear', url: VENDOR_LINKS.help },
  { text: 'Hire Us', icon: 'solar:case-round-linear', url: VENDOR_LINKS.hire },
] as const;

const PREVIEWS = [
  { title: 'Nuxtjs Preview', img: 'nuxt-cat-icon.svg' },
  { title: 'Angular Preview', img: 'angular-cat-icon.svg' },
  { title: 'VueJs Version', img: 'vue-cat-icon.svg' },
  { title: 'Nextjs Preview', img: 'next-cat-icon.svg' },
  { title: 'Reactjs Preview', img: 'react-cat-icon.svg' },
  { title: 'Bootstrap Preview', img: 'bt-cat-icon.svg' },
] as const;

export default function PromoTopbar() {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  return (
    <Box
      sx={{
        position: 'sticky',
        top: 0,
        zIndex: 15,
        height: 72,
        px: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 3,
        background: 'linear-gradient(90deg, #0F0533 0%, #1B0A5C 100%)',
        color: '#fff',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <a href={VENDOR_LINKS.site} target="_blank" rel="noreferrer" style={{ lineHeight: 0 }}>
          <img src={`${MM_IMG}/logos/logo-wrappixel.svg`} width={148} alt="WrapPixel" />
        </a>
        <Box sx={{ display: { xs: 'none', lg: 'flex' }, alignItems: 'center', gap: '16px', borderLeft: '1px solid rgba(255,255,255,.25)', pl: '24px' }}>
          {LINKS.map((l) => (
            <Box
              key={l.text}
              component="a"
              href={l.url}
              target="_blank"
              rel="noreferrer"
              sx={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#fff', textDecoration: 'none', fontSize: 16, '&:hover': { color: '#714BFF' } }}
            >
              <SolarIcon icon={l.icon} size={20} /> {l.text}
            </Box>
          ))}
        </Box>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <Box
          sx={{
            display: { xs: 'none', md: 'block' },
            fontSize: 15.04,
            fontWeight: 700,
            textTransform: 'uppercase',
            background: 'linear-gradient(90deg, #FFFFFF 0%, #8D70F8 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Checkout Pro Version
        </Box>
        <Box sx={{ display: 'flex', gap: '12px' }}>
          <MButton variant="outlined" rounded={9} onClick={(e) => setAnchor(e.currentTarget)} sx={{ color: '#fff', border: '1px solid rgba(236,240,242,.5)', fontSize: 16, fontWeight: 500 }}>
            Live Preview <IconChevronDown size={20} />
          </MButton>
          <Menu anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)} PaperProps={{ sx: { p: '12px', borderRadius: '8px' } }}>
            {PREVIEWS.map((p) => (
              <MenuItem key={p.title} onClick={() => setAnchor(null)} sx={{ gap: '12px', fontSize: 16 }}>
                <img src={`${MM_IMG}/technology/${p.img}`} width={18} alt="" /> {p.title}
              </MenuItem>
            ))}
          </Menu>
          <MButton href={VENDOR_LINKS.pro} target="_blank" rounded={9} sx={{ backgroundColor: '#8D70F8', color: '#fff', fontSize: 16, '&:hover': { backgroundColor: '#714BFF' } }}>
            <SolarIcon icon="solar:crown-linear" size={18} /> Get Pro
          </MButton>
          <MButton href={VENDOR_LINKS.allAccess} target="_blank" rounded={9} sx={{ backgroundColor: '#B3F143', color: '#29343d', fontSize: 16, '&:hover': { backgroundColor: '#90DE03' } }}>
            <SolarIcon icon="solar:bolt-linear" size={18} /> All Access Pass
          </MButton>
        </Box>
      </Box>
    </Box>
  );
}
