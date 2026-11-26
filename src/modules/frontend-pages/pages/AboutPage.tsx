/**
 * AboutPage — “Get to know Spike Dashboard Template” frontend landing page.
 * ----------------------------------------------------------------------------
 * Reference: 153
 * [measured] hero begins below 46px announcement + 100px nav; hero 400px tall;
 *            content width 1170px; setup cards 270×205px with 22px gaps.
 * Customise: hero copy and setup features are local constants below; colours are palette tokens.
 */
import { Box, Button, Card, CardContent, Grid, Stack, Typography } from '@mui/material';
import { IconActivity, IconBuildingStore, IconCoin, IconUsers } from '@/icons';
import { PageContainer } from '@/components/shared';
import { MarketingContentWidth, MarketingShell } from '../components/MarketingShell';

const FEATURES = [
  { title: 'Effective Support', text: 'Suspendisse vestibulum eu erat ac scelerisque.', color: 'primary.light', iconColor: 'primary.main', Icon: IconBuildingStore },
  { title: 'Expert Advisor', text: 'Suspendisse vestibulum eu erat ac scelerisque.', color: 'error.light', iconColor: 'error.main', Icon: IconUsers },
  { title: 'Low Fees', text: 'Suspendisse vestibulum eu erat ac scelerisque.', color: 'success.light', iconColor: 'success.main', Icon: IconCoin },
  { title: 'Loan Facility', text: 'Suspendisse vestibulum eu erat ac scelerisque.', color: 'warning.light', iconColor: 'warning.main', Icon: IconActivity },
] as const;

const AboutPage = () => (
  <PageContainer title="About" description="Get to know Spike Dashboard Template">
    <MarketingShell active="about">
      <Box component="section" sx={{ bgcolor: 'primary.light', minHeight: 400 }}>
        <Box sx={{ width: `min(${MarketingContentWidth}px, calc(100% - 40px))`, minHeight: 400, mx: 'auto', display: 'flex', alignItems: 'center', gap: { xs: 5, md: 10 }, py: 7.5 }}>
          <Box sx={{ flex: 1 }}>
            <Typography component="h1" sx={{ fontSize: { xs: 42, md: 50 }, lineHeight: 1.28, letterSpacing: '-0.035em', fontWeight: 600, maxWidth: 650 }}>
              Get to know Spike<br />Dashboard Template
            </Typography>
            <Stack direction="row" spacing={1.9} sx={{ mt: 2.8 }}>
              <Button variant="contained" size="small" sx={{ px: 2.8, py: 1.25, borderRadius: 2, fontSize: 16 }}>Create an account</Button>
              <Button variant="outlined" size="small" sx={{ px: 2.8, py: 1.25, borderRadius: 2, borderColor: 'primary.main', color: 'primary.main', fontSize: 16 }}>View Open Positions</Button>
            </Stack>
          </Box>
          <Typography sx={{ flex: 1, maxWidth: 475, fontSize: 16, lineHeight: 1.75, color: 'text.secondary' }}>
            Do you need a highly customizable and developer friendly premium next.js admin template packed with numerous features? <Box component="strong" sx={{ color: 'text.primary', fontWeight: 600 }}>Spike Next.js Admin Template</Box> has everything you need. This <Box component="strong" sx={{ color: 'text.primary', fontWeight: 600 }}>Murbased</Box> admin template is designed in accordance with industry standards and best practices to provide you.
          </Typography>
        </Box>
      </Box>
      <Box component="section" sx={{ bgcolor: 'background.paper', py: { xs: 7.5, md: 13.75 } }}>
        <Box sx={{ width: `min(${MarketingContentWidth}px, calc(100% - 40px))`, mx: 'auto' }}>
          <Typography component="h2" align="center" sx={{ fontSize: 42, lineHeight: 1.2, letterSpacing: '-0.035em', fontWeight: 600, mb: 1.6 }}>The hassle-free setup process</Typography>
          <Grid container spacing={2.25}>
            {FEATURES.map(({ title, text, color, iconColor, Icon }) => (
              <Grid key={title} size={{ xs: 12, sm: 6, md: 3 }}>
                <Card sx={{ height: 205, bgcolor: color, boxShadow: 'none', borderRadius: 3 }}>
                  <CardContent sx={{ p: 3.75, '&:last-child': { pb: 3.75 } }}>
                    <Box sx={{ width: 50, height: 50, bgcolor: 'background.paper', color: iconColor, borderRadius: 1.5, display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 1.55 }}>
                      <Icon size={25} stroke={1.6} />
                    </Box>
                    <Typography sx={{ fontSize: 17, fontWeight: 600, mb: 0.95 }}>{title}</Typography>
                    <Typography sx={{ fontSize: 15, lineHeight: 1.55, color: 'text.primary' }}>{text}</Typography>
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

export default AboutPage;
