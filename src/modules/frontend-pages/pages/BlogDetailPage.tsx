/**
 * BlogDetailPage — article hero, metadata and long-form article body.
 * ----------------------------------------------------------------------------
 * Reference: 155 (top) and 156 (scrolled)
 * [measured] 1170px article column; hero media 1170×448px; content padding 30px;
 *            article title 38px/600; sticky marketing nav remains 100px while scrolling.
 * Customise: article copy is in data/blog.ts; hero and avatar are ImageSlots in images.ts.
 */
import { useEffect, useState } from 'react';
import { Box, Card, Chip, Divider, IconButton, Stack, Typography } from '@mui/material';
import { IconArrowUp, IconCalendar, IconEye, IconMessageCircle } from '@/icons';
import { PageContainer } from '@/components/shared';
import ImageSlot from '@/components/shared/ImageSlot';
import { MarketingContentWidth, MarketingShell } from '../components/MarketingShell';
import { blogArticle } from '../data/blog';

const BlogDetailPage = () => {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <PageContainer title="Blog" description="Our most recent articles">
      <MarketingShell active="portfolio">
      <Box component="section" sx={{ bgcolor: 'primary.light', height: 190, display: 'flex', alignItems: 'center' }}>
        <Box sx={{ width: `min(${MarketingContentWidth}px, calc(100% - 40px))`, mx: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography component="h1" sx={{ fontSize: 35, fontWeight: 600, letterSpacing: '-0.03em' }}>Our most recent articles</Typography>
          <Stack direction="row" alignItems="center" spacing={1.9} sx={{ color: 'text.secondary', fontSize: 15 }}>
            <Typography sx={{ fontSize: 15 }}>SPIKE</Typography>
            <Typography sx={{ fontSize: 27, lineHeight: 1, color: 'text.primary' }}>›</Typography>
            <Typography sx={{ fontSize: 15, color: 'primary.main' }}>BLOG DETAIL PAGE</Typography>
          </Stack>
        </Box>
      </Box>
      <Box component="main" sx={{ bgcolor: 'background.default', py: 4.05, minHeight: 1375 }}>
        <Card sx={{ width: `min(${MarketingContentWidth}px, calc(100% - 40px))`, mx: 'auto', overflow: 'hidden', boxShadow: 'none', bgcolor: 'background.paper' }}>
          <Box sx={{ position: 'relative' }}>
            <ImageSlot id="frontend-pages.blog.hero" width="100%" height={448} shape="rect" compact sx={{ bgcolor: 'grey.600', border: 0 }} />
            <Chip label={blogArticle.readTime} size="small" sx={{ position: 'absolute', insetInlineEnd: 31, bottom: 15, height: 29, bgcolor: 'background.paper', color: 'text.primary', fontSize: 14, fontWeight: 600 }} />
          </Box>
          <Box sx={{ px: 3.75, pt: 0, pb: 3.75 }}>
            <Box sx={{ mt: -2.5, position: 'relative', width: 45, height: 45, borderRadius: '50%', overflow: 'hidden', border: 2, borderColor: 'background.paper' }}>
              <ImageSlot id="frontend-pages.blog.author" width={43} height={43} shape="circle" compact sx={{ bgcolor: 'warning.light', border: 0 }} />
            </Box>
            <Chip label={blogArticle.category} size="small" sx={{ mt: 1.9, height: 28, bgcolor: 'grey.100', color: 'text.primary', fontSize: 14 }} />
            <Typography component="h2" sx={{ mt: 2.5, fontSize: 38, lineHeight: 1.25, letterSpacing: '-0.035em', fontWeight: 600 }}>
              {blogArticle.title}
            </Typography>
            <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 1.55, mb: 3.1 }}>
              <Stack direction="row" spacing={2.5} alignItems="center" sx={{ color: 'text.secondary' }}>
                <Stack direction="row" spacing={0.75} alignItems="center"><IconEye size={19} stroke={1.6} /><Typography sx={{ fontSize: 15 }}>{blogArticle.views}</Typography></Stack>
                <Stack direction="row" spacing={0.75} alignItems="center"><IconMessageCircle size={19} stroke={1.6} /><Typography sx={{ fontSize: 15 }}>{blogArticle.comments}</Typography></Stack>
              </Stack>
              <Stack direction="row" spacing={0.45} alignItems="center" sx={{ color: 'text.secondary' }}><IconCalendar size={16} stroke={1.6} /><Typography sx={{ fontSize: 14 }}>{blogArticle.date}</Typography></Stack>
            </Stack>
          </Box>
          <Divider />
          <Box component="article" sx={{ px: 3.75, py: 5.6 }}>
            <Typography component="h3" sx={{ fontSize: 30, fontWeight: 600, mb: 1.55, letterSpacing: '-0.02em' }}>{blogArticle.heading}</Typography>
            <Typography sx={{ fontSize: 16, lineHeight: 1.45, color: 'text.secondary' }}>{blogArticle.intro}</Typography>
            <Box component="ul" sx={{ mt: 1.25, mb: 1.55, pl: 3.1, color: 'text.secondary', fontSize: 16, lineHeight: 1.45 }}>
              {blogArticle.bullets.map((bullet) => <Box component="li" key={bullet}>{bullet}</Box>)}
            </Box>
            <Typography sx={{ fontSize: 16, lineHeight: 1.45, color: 'text.secondary' }}>{blogArticle.secondParagraph}</Typography>
            <Divider sx={{ my: 1.9 }} />
            <Typography sx={{ fontSize: 16, lineHeight: 1.45, color: 'text.secondary' }}>{blogArticle.callout}</Typography>
            <Divider sx={{ my: 1.9 }} />
            <Typography sx={{ fontSize: 16, lineHeight: 1.45, color: 'text.secondary' }}>{blogArticle.outro}</Typography>
            <Divider sx={{ my: 1.9 }} />
            <Typography component="h4" sx={{ fontSize: 21, fontWeight: 600, mb: 0.95 }}>Tags</Typography>
            <Box component="ul" sx={{ mt: 0, mb: 1.9, pl: 3.1, color: 'text.secondary', fontSize: 16, lineHeight: 1.45 }}>
              {blogArticle.tags.map((tag) => <Box component="li" key={tag}>{tag}</Box>)}
            </Box>
            <Divider sx={{ mb: 1.9 }} />
            <Typography component="h4" sx={{ fontSize: 21, fontWeight: 600 }}>Share</Typography>
          </Box>
        </Card>
      </Box>
      {showTop && <IconButton aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} sx={{ position: 'fixed', insetInlineEnd: 35, bottom: 25, width: 60, height: 60, bgcolor: 'primary.main', color: 'primary.contrastText', '&:hover': { bgcolor: 'primary.dark' } }}>
        <IconArrowUp size={26} stroke={1.7} />
      </IconButton>}
      </MarketingShell>
    </PageContainer>
  );
};

export default BlogDetailPage;
