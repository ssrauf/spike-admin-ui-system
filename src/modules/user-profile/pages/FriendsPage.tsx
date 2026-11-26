/**
 * FriendsPage — profile hero with the Friends people grid.
 * -----------------------------------------------------------------------------
 * Reference: route listed in sidebar; the assigned captures show the same
 * profile-v1 shell pattern. Customise: edit `friends` in profileData.ts.
 */
import { Box } from '@mui/material';
import { PageContainer } from '@/components/shared';
import ProfileHero from '@/modules/user-profile/components/profile/ProfileHero';
import PeopleGrid from '@/modules/user-profile/components/profile/PeopleGrid';
import { friends } from '@/modules/user-profile/data/profileData';

const FriendsPage = () => <PageContainer title="Friends"><ProfileHero active="Friends" /><Box sx={{ pt: 1.25 }}><PeopleGrid title="Friends" count="12" people={friends} /></Box></PageContainer>;
export default FriendsPage;
