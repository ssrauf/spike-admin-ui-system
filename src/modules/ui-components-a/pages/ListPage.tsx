/**
 * ListPage — simple, nested, folder, and selected list examples.
 * -----------------------------------------------------------------------------
 * Reference: 119
 * [measured] Two-column demo grid; rows are 44px high with 16px horizontal
 * padding. Customise row selection and folder data in uiComponentsData.ts.
 */
import { useState } from 'react';
import { Box, Divider, List, ListItemButton, ListItemIcon, ListItemText, Typography } from '@mui/material';
import { SolarIcon } from '@/icons';
import { PageContainer, Breadcrumb, ParentCard } from '@/components/shared';
import DemoCard from '../components/DemoCard';
import { folderRows } from '../data/uiComponentsData';

const ListGlyph = ({ icon }: { icon: 'letter' | 'plain' | 'star' | 'gallery' | 'calendar' | 'users' }) => {
  const names: Record<typeof icon, 'solar:letter-line-duotone' | 'solar:plain-2-line-duotone' | 'solar:star-line-duotone' | 'solar:gallery-line-duotone' | 'solar:calendar-line-duotone' | 'solar:users-group-rounded-line-duotone'> = {
    letter: 'solar:letter-line-duotone', plain: 'solar:plain-2-line-duotone', star: 'solar:star-line-duotone', gallery: 'solar:gallery-line-duotone', calendar: 'solar:calendar-line-duotone', users: 'solar:users-group-rounded-line-duotone',
  };
  return <SolarIcon icon={names[icon]} size={20} />;
};

const SimpleList = ({ selected = false }: { selected?: boolean }) => {
  const [value, setValue] = useState(selected ? 'Drafts' : '');
  return <List disablePadding sx={{ width: '100%' }}>
    {['Inbox', 'Drafts'].map((label, index) => <ListItemButton key={label} selected={value === label} onClick={() => setValue(label)} sx={{ minHeight: 44, px: 1.5 }}><ListItemIcon sx={{ minWidth: 42 }}><ListGlyph icon={index === 0 ? 'letter' : 'plain'} /></ListItemIcon><ListItemText primary={label} /></ListItemButton>)}
    <Divider />
    {['Trash', 'Spam'].map((label) => <ListItemButton key={label} sx={{ minHeight: 44, px: 1.5 }}><ListItemText primary={label} /></ListItemButton>)}
  </List>;
};

const ListPage = () => (
  <PageContainer title="List" description="Spike Admin list component examples">
    <Breadcrumb title="List" items={[{ to: '/', title: 'Home' }, { title: 'List' }]} />
    <ParentCard title="List" contentSx={{ p: 3 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 2.5 }}>
        <DemoCard title="Simple"><SimpleList /></DemoCard>
        <DemoCard title="Nested"><List disablePadding><ListItemButton sx={{ minHeight: 42 }}><ListItemText primary="Nested List Items" /></ListItemButton>{[['Sent mail', 'plain'], ['Drafts', 'plain'], ['Inbox', 'letter'], ['Starred', 'star']].map(([label, icon]) => <ListItemButton key={label} sx={{ minHeight: 40, pl: 2 }}><ListItemIcon sx={{ minWidth: 42 }}><ListGlyph icon={icon as 'plain' | 'letter' | 'star'} /></ListItemIcon><ListItemText primary={label} /></ListItemButton>)}</List></DemoCard>
        <DemoCard title="Folder"><List disablePadding>{folderRows.map((row) => <ListItemButton key={row.label} sx={{ minHeight: 58, px: 1.5 }}><ListItemIcon><Box sx={{ width: 34, height: 34, borderRadius: '50%', bgcolor: 'secondary.light', color: 'secondary.main', display: 'grid', placeItems: 'center' }}><ListGlyph icon={row.icon} /></Box></ListItemIcon><ListItemText primary={row.label} secondary={row.date} /></ListItemButton>)}</List></DemoCard>
        <DemoCard title="Selected"><SimpleList selected /></DemoCard>
      </Box>
      <Typography variant="caption" sx={{ display: 'none' }}>List examples</Typography>
    </ParentCard>
  </PageContainer>
);

export default ListPage;
