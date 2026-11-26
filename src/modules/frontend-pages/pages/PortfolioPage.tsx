/**
 * PortfolioPage — gallery grid with search and image cards.
 * ----------------------------------------------------------------------------
 * Reference: 154
 * [measured] banner after the 100px nav is 190px; gallery column 1170px;
 *            three 375px cards, 22px horizontal gap, 22px vertical gap;
 *            media area 225px and metadata area 90px.
 * Customise: card copy lives in data/gallery.ts; image exports are declared in images.ts.
 */
import { useState } from 'react';
import { Box, Card, CardContent, Chip, Grid, IconButton, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import { IconDotsVertical, IconSearch } from '@/icons';
import { PageContainer } from '@/components/shared';
import ImageSlot from '@/components/shared/ImageSlot';
import { MarketingContentWidth, MarketingShell } from '../components/MarketingShell';
import { galleryItems } from '../data/gallery';

const PortfolioPage = () => {
  const [query, setQuery] = useState('');
  const items = galleryItems.filter((item) => item.title.toLowerCase().includes(query.toLowerCase()));
  return (
    <PageContainer title="Portfolio" description="Explore Our Latest Works">
      <MarketingShell active="portfolio">
        <Box component="section" sx={{ bgcolor: 'primary.light', height: 190, display: 'flex', alignItems: 'center' }}>
          <Box sx={{ width: `min(${MarketingContentWidth}px, calc(100% - 40px))`, mx: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography component="h1" sx={{ fontSize: 35, fontWeight: 600, letterSpacing: '-0.03em' }}>Explore Our Latest Works</Typography>
            <Stack direction="row" alignItems="center" spacing={1.9} sx={{ color: 'text.secondary' }}>
              <Typography sx={{ fontSize: 15 }}>SPIKE</Typography>
              <Typography sx={{ fontSize: 27, lineHeight: 1, color: 'text.primary' }}>›</Typography>
              <Typography sx={{ fontSize: 15, color: 'primary.main' }}>PORTFOLIO PAGE</Typography>
            </Stack>
          </Box>
        </Box>
        <Box component="main" sx={{ bgcolor: 'background.default', minHeight: 875, py: 5.3 }}>
          <Box sx={{ width: `min(${MarketingContentWidth}px, calc(100% - 40px))`, mx: 'auto' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3.1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                <Typography component="h2" sx={{ fontSize: 25, fontWeight: 600 }}>Gallery</Typography>
                <Chip label="12" size="small" sx={{ height: 26, bgcolor: 'grey.400', color: 'common.white', fontSize: 14, '& .MuiChip-label': { px: 1 } }} />
              </Box>
              <TextField
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search Gallery"
                size="small"
                aria-label="Search Gallery"
                sx={{ width: 218, '& .MuiOutlinedInput-root': { height: 40, bgcolor: 'background.paper', borderRadius: 2, fontSize: 15 }, '& input': { py: 0.65 } }}
                InputProps={{ startAdornment: <InputAdornment position="start"><IconSearch size={19} stroke={1.5} /></InputAdornment> }}
              />
            </Box>
            <Grid container spacing={2.75}>
              {items.map((item) => (
                <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
                  <Card sx={{ overflow: 'hidden', boxShadow: 'none', bgcolor: 'background.paper' }}>
                    <ImageSlot id={item.id} width="100%" height={225} shape="rect" compact sx={{ bgcolor: 'primary.light', border: 0 }} />
                    <CardContent sx={{ height: 90, p: 2.5, '&:last-child': { pb: 2.5 }, position: 'relative' }}>
                      <Typography noWrap sx={{ fontSize: 17, fontWeight: 500, lineHeight: 1.4 }}>{item.title}</Typography>
                      <Typography sx={{ fontSize: 14, color: 'text.secondary', mt: 0.3 }}>{item.date}</Typography>
                      <IconButton size="small" aria-label={`More actions for ${item.title}`} sx={{ position: 'absolute', insetInlineEnd: 11, top: 17, color: 'text.secondary' }}>
                        <IconDotsVertical size={20} stroke={1.5} />
                      </IconButton>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Box>
      </MarketingShell>
    </PageContainer>
  );
};

export default PortfolioPage;
