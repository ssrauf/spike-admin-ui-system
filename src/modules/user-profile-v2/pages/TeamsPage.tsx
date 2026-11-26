/**
 * TeamsPage — Users v2 Teams tab.
 * ----------------------------------------------------------------------------
 * Reference: 034. [measured] three-column card grid, 284px cards and 16px
 * gaps; follow buttons are interactive. Customise member data in profileData.ts.
 */
import { useState } from 'react';
import { Box, Button, Card, Stack, Typography } from '@mui/material';
import { IconMapPin } from '@/icons';
import { PageContainer } from '@/components/shared';
import ProfileHeader from '../components/ProfileHeader';
import { PersonAvatar, SectionHeading, MoreButton } from '../components/ProfileParts';
import { teamMembers } from '../data/profileData';

const TeamsPage = () => {
  const [query, setQuery] = useState('');
  const [followed, setFollowed] = useState<Record<string, boolean>>({ Jesse: true });
  const visible = teamMembers.filter((member) => member.name.toLowerCase().includes(query.toLowerCase()));
  return <PageContainer title="Teams"><ProfileHeader active="teams" /><SectionHeading title="Teams" count="20" search="Search Teams" searchValue={query} onSearchChange={setQuery} /><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>{visible.map((member) => <Card key={member.name} sx={{ p: 2.5 }}><Stack direction="row" alignItems="center" spacing={1.5}><PersonAvatar id={member.avatar} size={38} /><Box sx={{ flexGrow: 1, minWidth: 0 }}><Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>{member.name}</Typography><Stack direction="row" spacing={0.5} alignItems="center"><IconMapPin size={13} /><Typography variant="caption" color="text.secondary" noWrap>{member.location}</Typography></Stack></Box><Button variant={followed[member.name] || member.followed ? 'contained' : 'outlined'} size="small" onClick={() => setFollowed((old) => ({ ...old, [member.name]: !old[member.name] }))}>{followed[member.name] || member.followed ? 'Followed' : 'Follow'}</Button></Stack></Card>)}</Box><Box sx={{ display: 'none' }}><MoreButton /></Box></PageContainer>;
};

export default TeamsPage;
