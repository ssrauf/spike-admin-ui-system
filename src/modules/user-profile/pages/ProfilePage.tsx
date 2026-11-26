/**
 * ProfilePage — profile v1 landing page and feed.
 * -----------------------------------------------------------------------------
 * Reference: 024, 025, 029, 158. The standard page uses a 295px sidebar and
 * flexible feed column; the tight 158 reference is a geometry-only Photos crop.
 * Customise content in data/profileData.ts and the profile components.
 */
import { Box, Card, CardContent, Stack, Typography } from '@mui/material';
import { IconBriefcase, IconDeviceDesktop, IconMail, IconMapPin } from '@/icons';
import { PageContainer } from '@/components/shared';
import ProfileHero from '@/modules/user-profile/components/profile/ProfileHero';
import PhotosCard from '@/modules/user-profile/components/profile/PhotosCard';
import { ShareComposer } from '@/modules/user-profile/components/profile/SocialPost';
import SocialPost from '@/modules/user-profile/components/profile/SocialPost';

const ProfilePage = () => {
  const isPhotosCrop = typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('photosCrop');
  if (isPhotosCrop) {
    return <Box sx={{ position: 'fixed', inset: 0, zIndex: 1500, bgcolor: 'background.default', overflow: 'hidden' }}><PhotosCard tightCrop /></Box>;
  }

  return <PageContainer title="Profile">
    <ProfileHero active="Profile" />
    <Box sx={{ display: 'grid', gridTemplateColumns: '295px minmax(0, 1fr)', gap: 2.5, alignItems: 'start' }}>
      <Box>
        <Card sx={{ mb: 2.5 }}>
          <CardContent sx={{ p: 3, '&:last-child': { pb: 3 } }}>
            <Typography variant="h5" sx={{ fontSize: '1.125rem', mb: 1.5 }}>Introduction</Typography>
            <Typography variant="body2" sx={{ lineHeight: 1.55, mb: 1.5 }}>Hello, I am Mathew Anderson. I love making websites and graphics. Lorem ipsum dolor sit amet, consectetur adipiscing elit.</Typography>
            <Info icon={<IconBriefcase size={17} />} text="Sir, P.P Institute Of Science" />
            <Info icon={<IconMail size={17} />} text="xyzjonathan@gmail.com" />
            <Info icon={<IconDeviceDesktop size={17} />} text="www.xyz.com" />
            <Info icon={<IconMapPin size={17} />} text="Newyork, USA - 100001" />
          </CardContent>
        </Card>
        <PhotosCard />
      </Box>
      <Box><ShareComposer /><SocialPost /><SocialPost second /></Box>
    </Box>
  </PageContainer>;
};

const Info = ({ icon, text }: { icon: React.ReactNode; text: string }) => <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mb: 1.5 }}><Box sx={{ color: 'text.primary', display: 'flex' }}>{icon}</Box><Typography sx={{ fontSize: '0.8125rem', fontWeight: 600 }}>{text}</Typography></Stack>;
export default ProfilePage;
