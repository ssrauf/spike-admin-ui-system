/**
 * GalleryPage — profile hero and three-column media gallery.
 * -----------------------------------------------------------------------------
 * Reference: 027, 028. [measured] 3× cards, 296px image width, 177px image
 * height; scrolled shot 028 shows two full rows. Customise galleryItems data.
 */
import { useMemo, useState } from 'react';
import { Box, Card, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import { IconDotsVertical, IconSearch } from '@/icons';
import { PageContainer } from '@/components/shared';
import ProfileHero from '@/modules/user-profile/components/profile/ProfileHero';
import ImageSlot from '@/components/shared/ImageSlot';
import { galleryItems } from '@/modules/user-profile/data/profileData';

const GalleryPage = () => { const [query, setQuery] = useState(''); const items = useMemo(() => galleryItems.filter((item) => item.name.toLowerCase().includes(query.toLowerCase())), [query]); return <PageContainer title="Gallery"><ProfileHero active="Gallery" /><Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2.25, pt: 1.25 }}><Stack direction="row" alignItems="center" spacing={1}><Typography variant="h4" sx={{ fontSize: '1.25rem' }}>Gallery</Typography><Box sx={{ bgcolor: 'grey.400', color: 'common.white', borderRadius: 5, px: 0.8, py: 0.15, fontSize: '0.6875rem' }}>12</Box></Stack><TextField size="small" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search Gallery" InputProps={{ startAdornment: <InputAdornment position="start"><IconSearch size={15} /></InputAdornment> }} sx={{ width: 172, '& .MuiOutlinedInput-root': { borderRadius: 5, height: 32 }, '& input': { py: 0, fontSize: '0.75rem' } }} /></Stack><Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: 2.5 }}>{items.map((item) => <Card key={item.name} sx={{ overflow: 'hidden' }}><ImageSlot id={item.image} width="100%" height={177} shape="rounded" sx={{ borderRadius: 0 }} /><Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ p: 2 }}><Box><Typography sx={{ fontSize: '0.8125rem', fontWeight: 600 }}>{item.name}</Typography><Typography variant="caption" color="text.secondary">{item.date}</Typography></Box><IconDotsVertical size={16} /></Stack></Card>)}</Box></PageContainer>; };
export default GalleryPage;
