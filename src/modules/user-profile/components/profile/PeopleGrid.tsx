/**
 * PeopleGrid — Followers/Friends heading, search field and compact person cards.
 * -----------------------------------------------------------------------------
 * Reference: 026. [measured] 3 equal columns, 77px cards, 20px row gap.
 * Customise: pass a different people array and heading/count for Friends.
 */
import { useMemo, useState } from 'react';
import { Box, Button, Card, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import { IconMapPin, IconSearch } from '@/icons';
import ImageSlot from '@/components/shared/ImageSlot';
import type { Person } from '@/modules/user-profile/data/profileData';

interface PeopleGridProps { title: string; count: string; people: Person[]; }

const PeopleGrid = ({ title, count, people }: PeopleGridProps) => {
  const [query, setQuery] = useState('');
  const [followed, setFollowed] = useState<Record<string, boolean>>({});
  const visible = useMemo(() => people.filter((person) => person.name.toLowerCase().includes(query.toLowerCase())), [people, query]);
  return <Box>
    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2.25 }}>
      <Stack direction="row" alignItems="center" spacing={1}><Typography variant="h4" sx={{ fontSize: '1.25rem' }}>{title}</Typography><Box sx={{ bgcolor: 'grey.400', color: 'common.white', borderRadius: 5, px: 0.8, py: 0.15, fontSize: '0.6875rem' }}>{count}</Box></Stack>
      <TextField size="small" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${title}`} InputProps={{ startAdornment: <InputAdornment position="start"><IconSearch size={15} /></InputAdornment> }} sx={{ width: 172, '& .MuiOutlinedInput-root': { borderRadius: 5, height: 32 }, '& input': { py: 0, fontSize: '0.75rem' } }} />
    </Stack>
    <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 2.5 }}>
      {visible.map((person) => { const isFollowed = followed[person.name] ?? person.followed ?? false; return <Card key={person.name} sx={{ height: 77 }}><Stack direction="row" alignItems="center" sx={{ height: '100%', px: 3, gap: 1.5 }}><ImageSlot id={person.avatar} width={36} height={36} shape="circle" compact /><Box sx={{ minWidth: 0, flex: 1 }}><Typography sx={{ fontSize: '0.875rem', fontWeight: 600, lineHeight: 1.35, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{person.name}</Typography><Stack direction="row" alignItems="center" spacing={0.4}><IconMapPin size={12} /><Typography variant="caption" color="text.secondary" noWrap>{person.location}</Typography></Stack></Box><Button size="small" variant={isFollowed ? 'contained' : 'outlined'} onClick={() => setFollowed((current) => ({ ...current, [person.name]: !isFollowed }))} sx={{ borderRadius: 5, minWidth: isFollowed ? 62 : 54, px: 1, fontSize: '0.6875rem' }}>{isFollowed ? 'Followed' : 'Follow'}</Button></Stack></Card>; })}
    </Box>
  </Box>;
};

export default PeopleGrid;
