/**
 * ConnectionsPage — Users v2 Connections gallery.
 * ----------------------------------------------------------------------------
 * Reference: 036. [measured] gallery is a three-column grid with 18px gaps,
 * 189px image crops and 76px metadata rows. Customise gallery
 * data in data/profileData.ts.
 */
import { Box, Card, IconButton, Stack, Typography } from '@mui/material';
import { IconDotsVertical } from '@/icons';
import { PageContainer } from '@/components/shared';
import ProfileHeader from '../components/ProfileHeader';
import { SectionHeading } from '../components/ProfileParts';
import { galleryItems } from '../data/profileData';
import ImageSlot from '@/components/shared/ImageSlot';

const ConnectionsPage = () => <PageContainer title="Connections"><Box sx={{ maxWidth: 945, mx: 'auto' }}><Box sx={{ display: { xs: 'block', md: 'none' } }}><ProfileHeader active="connections" /></Box><SectionHeading title="Connections" count="12" search="Search Connections" /><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 2.25 }}>{galleryItems.map((item) => <Card key={item.title} sx={{ overflow: 'hidden' }}><ImageSlot id={item.image} width="100%" height={189} shape="rect" /><Stack direction="row" alignItems="center" sx={{ minHeight: 76, px: 2 }}><Box sx={{ flexGrow: 1, minWidth: 0 }}><Typography variant="body2" sx={{ fontWeight: 600 }} noWrap>{item.title}</Typography><Typography variant="caption" color="text.secondary">{item.date}</Typography></Box><IconButton size="small"><IconDotsVertical size={16} /></IconButton></Stack></Card>)}</Box></Box></PageContainer>;

export default ConnectionsPage;
