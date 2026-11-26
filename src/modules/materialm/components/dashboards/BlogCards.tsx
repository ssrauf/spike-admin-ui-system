/**
 * <BlogCards /> — the Materialm dashboard's three responsive blog cards.
 * ----------------------------------------------------------------------------
 * Props: none. Measured specs: 250px cover image, 1.09 hover scale, 40px
 * avatar overlapping the cover by 28px, and compact metadata rows.
 * Usage: render in the dashboard's full-width grid cell.
 */
import { Avatar, Box, Card, Grid, Typography } from '@mui/material';
import { IconCircle, IconEye, IconMessage2 } from '@tabler/icons-react';
import MChip from '../shared/MChip';
import { BlogCardData } from '../../data/dashboardData';
import { MM } from '../../theme/tokens';

export default function BlogCards() {
  return (
    <Grid container spacing={3}>
      {BlogCardData.map((card) => (
        <Grid key={card.title} size={{ xs: 12, sm: 6, md: 4 }}>
          <Card sx={{ overflow: 'hidden', '&:hover img.blog-cover': { transform: 'scale(1.09)' } }}>
            <Box sx={{ position: 'relative', height: 250, overflow: 'hidden', borderRadius: '12px 12px 0 0' }}>
              <Box component="img" className="blog-cover" src={card.coveravatar} alt="" sx={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform .25s ease' }} />
              <Box sx={{ position: 'absolute', right: 16, bottom: 16 }}><MChip bg={MM.surface} fg={MM.textSecondary} size="small">{card.read}</MChip></Box>
            </Box>
            <Box sx={{ px: '24px', pb: '24px' }}>
              <Avatar src={card.avatar} alt="" sx={{ width: 40, height: 40, mt: '-28px', position: 'relative', border: `2px solid ${MM.surface}` }} />
              <Box sx={{ pt: 2 }}>
                <MChip bg={MM.grey100} fg={MM.textSecondary} size="small">{card.category}</MChip>
                <Typography component="a" href={card.link} variant="h5" sx={{ display: 'block', color: MM.textPrimary, textDecoration: 'none', mt: 3, mb: 3, fontSize: 13, lineHeight: '19px', fontWeight: 600 }}>{card.title}</Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', color: MM.textSecondary, whiteSpace: 'nowrap' }}>
                    <IconEye size={18} stroke={1.7} color={MM.textPrimary} /><Typography component="span" sx={{ ml: 0.75, fontSize: 15, color: MM.textSecondary }}>{card.view}</Typography>
                    <IconMessage2 size={18} stroke={1.7} color={MM.textPrimary} style={{ marginLeft: 16 }} /><Typography component="span" sx={{ ml: 0.75, fontSize: 15, color: MM.textSecondary }}>{card.comments}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 0, color: MM.textSecondary }}>
                    <IconCircle size={10} fill={MM.textPrimary} color={MM.textPrimary} stroke={1} /><Typography component="span" sx={{ ml: 0.75, fontSize: 12, color: MM.textSecondary, whiteSpace: 'nowrap' }}>{card.time}</Typography>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
