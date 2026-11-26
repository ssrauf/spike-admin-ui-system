/**
 * ProfileHero — cover, stats, identity, social actions and profile tabs.
 * -----------------------------------------------------------------------------
 * Reference: 024, 026, 027. [measured] full-width card; 280px cover;
 * 104px identity strip; 40px tab strip. Customise the active tab and profile
 * copy in the props; the shared cover/avatar slots live in images.ts.
 */
import { Box, Button, Card, IconButton, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import { IconBrandFacebook, IconBrandInstagram, IconBrandTwitter, IconBrandYoutube, IconFileDescription, IconHeart, IconPhoto, IconUserCircle, IconUsers } from '@/icons';
import ImageSlot from '@/components/shared/ImageSlot';

const tabs = [
  { label: 'Profile', href: '/apps/user-profile/profile', Icon: IconUserCircle },
  { label: 'Followers', href: '/apps/user-profile/followers', Icon: IconHeart },
  { label: 'Friends', href: '/apps/user-profile/friends', Icon: IconUsers },
  { label: 'Gallery', href: '/apps/user-profile/gallery', Icon: IconPhoto },
];

export interface ProfileHeroProps { active: 'Profile' | 'Followers' | 'Friends' | 'Gallery'; }

const ProfileHero = ({ active }: ProfileHeroProps) => (
  <Card sx={{ overflow: 'hidden', mb: 2.5 }}>
    <Box sx={{ height: 280, position: 'relative' }}>
      <ImageSlot id="user-profile.cover" width="100%" height={280} shape="rounded" sx={{ borderRadius: 0 }} />
      <Box sx={{ position: 'absolute', left: '50%', bottom: -38, transform: 'translateX(-50%)', p: '4px', borderRadius: '50%', bgcolor: 'background.paper', boxShadow: 2 }}>
        <ImageSlot id="user-profile.profile-avatar" width={80} height={80} shape="circle" compact />
      </Box>
    </Box>
    <Box sx={{ height: 104, position: 'relative', display: 'flex', alignItems: 'center', px: 4 }}>
      <Stack direction="row" spacing={3.25} sx={{ width: 330 }}>
        <ProfileStat icon={<IconFileDescription size={17} />} value="938" label="Posts" />
        <ProfileStat icon={<IconUserCircle size={17} />} value="3,586" label="Followers" />
        <ProfileStat icon={<IconUsers size={17} />} value="2,659" label="Following" />
      </Stack>
      <Box sx={{ flex: 1, textAlign: 'center', pt: 2.5 }}>
        <Typography sx={{ fontWeight: 600, fontSize: '1rem', lineHeight: 1.3 }}>Mathew Anderson</Typography>
        <Typography variant="body2" color="text.secondary">Designer</Typography>
      </Box>
      <Stack direction="row" alignItems="center" spacing={1.25} sx={{ width: 330, justifyContent: 'flex-end' }}>
        <SocialButton label="Facebook" color="primary.main"><IconBrandFacebook size={16} /></SocialButton>
        <SocialButton label="Twitter" color="info.main"><IconBrandTwitter size={16} /></SocialButton>
        <SocialButton label="Instagram" color="secondary.main"><IconBrandInstagram size={16} /></SocialButton>
        <SocialButton label="Youtube" color="error.main"><IconBrandYoutube size={16} /></SocialButton>
        <Button variant="contained" size="small" sx={{ ml: 0.5, borderRadius: 5 }}>Add To Story</Button>
      </Stack>
    </Box>
    <Box sx={{ height: 40, bgcolor: 'background.default', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', px: 1.25, gap: 0.5 }}>
      {tabs.map(({ label, href, Icon }) => {
        const isActive = label === active;
        return <Box key={label} component={RouterLink} to={href} sx={{ height: 40, display: 'flex', alignItems: 'center', gap: 0.75, px: 1.25, borderBottom: 2, borderColor: isActive ? 'primary.main' : 'transparent', color: isActive ? 'primary.main' : 'text.primary', fontSize: '0.8125rem' }}><Icon size={17} stroke={1.8} /><span>{label}</span></Box>;
      })}
    </Box>
  </Card>
);

const ProfileStat = ({ icon, value, label }: { icon: React.ReactNode; value: string; label: string }) => <Box sx={{ textAlign: 'center', minWidth: 62 }}><Box sx={{ color: 'text.primary', height: 22 }}>{icon}</Box><Typography sx={{ fontWeight: 600, fontSize: '1.05rem', lineHeight: 1.15 }}>{value}</Typography><Typography variant="body2" color="text.secondary">{label}</Typography></Box>;
const SocialButton = ({ label, color, children }: { label: string; color: string; children: React.ReactNode }) => <IconButton aria-label={label} size="small" sx={{ width: 24, height: 24, bgcolor: color, color: 'common.white', '&:hover': { bgcolor: color } }}>{children}</IconButton>;

export default ProfileHero;
