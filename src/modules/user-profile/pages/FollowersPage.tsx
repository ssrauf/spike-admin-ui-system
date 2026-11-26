/**
 * FollowersPage — profile hero with the Followers people grid.
 * -----------------------------------------------------------------------------
 * Reference: 026. [measured] 20px gap below hero; 3-column card grid.
 * Customise: edit `people` in data/profileData.ts.
 */
import { Box } from '@mui/material';
import { PageContainer } from '@/components/shared';
import ProfileHero from '@/modules/user-profile/components/profile/ProfileHero';
import PeopleGrid from '@/modules/user-profile/components/profile/PeopleGrid';
import { people } from '@/modules/user-profile/data/profileData';

const FollowersPage = () => <PageContainer title="Followers"><ProfileHero active="Followers" /><Box sx={{ pt: 1.25 }}><PeopleGrid title="Followers" count="20" people={people} /></Box></PageContainer>;
export default FollowersPage;
