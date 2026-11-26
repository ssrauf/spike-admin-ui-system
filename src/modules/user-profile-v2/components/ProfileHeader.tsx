/**
 * ProfileHeader — cover, Mike Nielsen summary and Users v2 tabs.
 * ----------------------------------------------------------------------------
 * Reference: 030, 034, 035. [measured] cover 266px tall; summary overlaps by
 * 40px; card bottom navigation is 52px high. Customise tab labels and profile
 * copy in this file; replace artwork through images.ts.
 */
import { useNavigate } from 'react-router';
import { Box, Button, Card, Chip, Stack, Tab, Tabs, Typography } from '@mui/material';
import { IconGridDots, IconPlus, IconUserCircle, IconUsers, IconMessageCircle } from '@/icons';
import ImageSlot from '@/components/shared/ImageSlot';

const tabs = [
  { label: 'My Profile', path: '/apps/user-profile2/profile', icon: IconUserCircle },
  { label: 'Teams', path: '/apps/user-profile2/teams', icon: IconUsers },
  { label: 'Projects', path: '/apps/user-profile2/projects', icon: IconGridDots },
  { label: 'Connections', path: '/apps/user-profile2/connections', icon: IconMessageCircle },
];

export interface ProfileHeaderProps { active: 'profile' | 'teams' | 'projects' | 'connections' }

const ProfileHeader = ({ active }: ProfileHeaderProps) => {
  const navigate = useNavigate();
  const activeIndex = tabs.findIndex((tab) => tab.path.endsWith(active));
  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ height: 266, borderRadius: 2, overflow: 'hidden' }}>
        <ImageSlot id="user-profile-v2.profile.cover" width="100%" height={266} shape="rounded" />
      </Box>
      <Card sx={{ position: 'relative', mx: { xs: 1, md: 2 }, mt: -4, overflow: 'hidden' }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} alignItems={{ xs: 'flex-start', sm: 'center' }} justifyContent="space-between" sx={{ px: { xs: 2, md: 3.5 }, pt: 3, pb: 2, gap: 2 }}>
          <Stack direction="row" alignItems="center" spacing={2}>
            <Box sx={{ position: 'relative', width: 82, height: 82, flexShrink: 0 }}>
              <Box sx={{ width: 78, height: 78, borderRadius: '50%', bgcolor: 'info.light', overflow: 'hidden' }}>
                <ImageSlot id="user-profile-v2.avatar.mike" width={78} height={78} shape="circle" compact />
              </Box>
              <Box sx={{ position: 'absolute', right: -3, bottom: 0, width: 24, height: 24, borderRadius: '50%', bgcolor: 'primary.main', color: 'primary.contrastText', display: 'grid', placeItems: 'center', border: 2, borderColor: 'background.paper' }}>
                <IconPlus size={15} />
              </Box>
            </Box>
            <Box>
              <Stack direction="row" alignItems="center" spacing={1}>
                <Typography sx={{ fontSize: '1.25rem', fontWeight: 600 }}>Mike Nielsen</Typography>
                <Chip label="Admin" size="small" color="info" variant="outlined" sx={{ height: 20 }} />
              </Stack>
              <Typography variant="body2">Dream big. Think different. Do great!</Typography>
              <Stack direction="row" alignItems="center" spacing={0.75}>
                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: 'success.main' }} />
                <Typography variant="body2">Active</Typography>
              </Stack>
            </Box>
          </Stack>
          <Button variant="contained" size="small">Edit Profile</Button>
        </Stack>
        <Tabs value={activeIndex < 0 ? 0 : activeIndex} onChange={(_, value: number) => navigate(tabs[value].path)} sx={{ px: { xs: 1, md: 3 }, minHeight: 52 }}>
          {tabs.map(({ label, icon: Icon }) => <Tab key={label} label={label} icon={<Icon size={17} />} iconPosition="start" sx={{ minHeight: 52, px: 1.5 }} />)}
        </Tabs>
      </Card>
    </Box>
  );
};

export default ProfileHeader;
