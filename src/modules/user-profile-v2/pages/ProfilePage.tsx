/**
 * ProfilePage — Users v2 My Profile tab.
 * ----------------------------------------------------------------------------
 * Reference: 030–033. [measured] main lower grid is 278px + flexible feed;
 * the long feed intentionally creates the scroll states shown in 031–033.
 * Customise: profile facts and feed content live in data/profileData.ts.
 */
import { Box, Card, Divider, Stack, Typography } from '@mui/material';
import { IconBook, IconBriefcase, IconLanguage, IconMail, IconMapPin, IconPhone, IconBrandSkype } from '@/icons';
import { PageContainer } from '@/components/shared';
import ProfileHeader from '../components/ProfileHeader';
import { FeedCard, CommentThread } from '../components/FeedCards';
import { StatCard } from '../components/ProfileParts';

const InfoRow = ({ icon: Icon, title, value, tone }: { icon: typeof IconPhone; title: string; value: string; tone: 'error' | 'success' | 'info' | 'warning' }) => <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.75 }}><Box sx={{ width: 34, height: 34, borderRadius: 2, bgcolor: `${tone}.light`, color: `${tone}.main`, display: 'grid', placeItems: 'center' }}><Icon size={17} /></Box><Box><Typography variant="body2" sx={{ fontWeight: 600 }}>{title}</Typography><Typography variant="body2" color="text.secondary">{value}</Typography></Box></Stack>;

const AboutCard = () => <Card sx={{ p: 2.5 }}><Typography variant="h5" sx={{ fontSize: '1.05rem', mb: 1.25 }}>About me</Typography><Typography variant="body2" sx={{ lineHeight: 1.55 }}>Hello, I’m Mike Nielsen. I’m a professional who designs, develops, tests, and maintains software applications and systems.</Typography><Divider sx={{ my: 1.75 }} /><Typography variant="h5" sx={{ fontSize: '1.05rem', mb: 1.5 }}>Contact</Typography><InfoRow icon={IconPhone} tone="error" title="Call" value="(123) 456-7890" /><InfoRow icon={IconMail} tone="success" title="Email" value="jonathan@spike.com" /><InfoRow icon={IconBrandSkype} tone="info" title="Skype" value="jonathan.doe" /><Divider sx={{ my: 1.75 }} /><Typography variant="h5" sx={{ fontSize: '1.05rem', mb: 1.5 }}>Other</Typography><InfoRow icon={IconMapPin} tone="warning" title="Location" value="Newyork, USA - 100001" /><InfoRow icon={IconBook} tone="success" title="Education" value="Saint Josef Institute of Science" /><InfoRow icon={IconLanguage} tone="info" title="Language" value="English" /></Card>;

const TeamsMini = () => <Card sx={{ p: 2.5, mt: 2 }}><Typography variant="h5" sx={{ fontSize: '1.05rem', mb: 1.5 }}>Teams</Typography><Stack spacing={1.5}><Stack direction="row" alignItems="center" spacing={1.25}><Box sx={{ width: 34, height: 34, borderRadius: 2, bgcolor: 'info.light', color: 'info.main', display: 'grid', placeItems: 'center' }}><IconBriefcase size={17} /></Box><Box><Typography variant="body2" sx={{ fontWeight: 600 }}>Backend Developer</Typography><Typography variant="body2" color="text.secondary">120 members</Typography></Box></Stack><Stack direction="row" alignItems="center" spacing={1.25}><Box sx={{ width: 34, height: 34, borderRadius: 2, bgcolor: 'primary.light', color: 'primary.main', display: 'grid', placeItems: 'center' }}><IconBriefcase size={17} /></Box><Box><Typography variant="body2" sx={{ fontWeight: 600 }}>React Developer</Typography><Typography variant="body2" color="text.secondary">84 members</Typography></Box></Stack></Stack></Card>;

const ProfilePage = () => <PageContainer title="Profile"><ProfileHeader active="profile" /><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '278px minmax(0, 1fr)' }, gap: 2.5, alignItems: 'start' }}><Box><AboutCard /><TeamsMini /></Box><Box><Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 2, mb: 2 }}><StatCard value="680" label="Tasks Done" tone="info" icon={<IconBook size={19} />} /><StatCard value="42" label="Projects" tone="success" icon={<IconBriefcase size={19} />} /><StatCard value="$780" label="Sales" tone="error" icon={<IconBriefcase size={19} />} /></Box><FeedCard /><CommentThread /></Box></Box></PageContainer>;

export default ProfilePage;
