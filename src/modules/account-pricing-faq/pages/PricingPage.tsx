/**
 * PricingPage — three membership cards and monthly/yearly switch.
 * -----------------------------------------------------------------------------
 * Reference: 017. [measured] content heading begins ~28px below breadcrumb;
 * cards are three equal columns, 30px inner padding, and 480px tall.
 * Customise: tier copy and feature states in data/pricing.ts; card spacing and
 * the 72×80 medal slots are kept here for visual tuning.
 */
import { useState } from 'react';
import { Box, Button, Card, Chip, FormControlLabel, Stack, Switch, Typography } from '@mui/material';
import { IconCheck, IconX } from '@/icons';
import { Breadcrumb, PageContainer } from '@/components/shared';
import ImageSlot from '@/components/shared/ImageSlot';
import { pricingTiers } from '../data/pricing';

const PricingPage = () => {
  const [yearly, setYearly] = useState(false);
  return (
    <PageContainer title="Pricing" description="Flexible plans tailored to fit your community's unique needs.">
      <Breadcrumb title="Pricing" items={[{ to: '/', title: 'Home' }, { title: 'Pricing' }]} />
      <Box sx={{ maxWidth: 930, mx: 'auto' }}>
        <Typography variant="h4" align="center" sx={{ fontSize: '1.5rem', lineHeight: 1.25, maxWidth: 600, mx: 'auto' }}>
          Flexible Plans Tailored to Fit Your Community&apos;s
          <br />
          Unique Needs!
        </Typography>
        <Stack direction="row" justifyContent="center" alignItems="center" spacing={0.5} sx={{ mt: 2.5, mb: 5 }}>
          <Typography variant="body2" color="text.secondary">Monthly</Typography>
          <FormControlLabel
            sx={{ m: 0, '& .MuiFormControlLabel-label': { display: 'none' } }}
            control={<Switch size="small" checked={yearly} onChange={(event) => setYearly(event.target.checked)} />}
            label="Yearly billing"
          />
          <Typography variant="body2" color="text.secondary">Yearly</Typography>
        </Stack>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5} alignItems="stretch">
          {pricingTiers.map((tier) => (
            <Card key={tier.name} sx={{ flex: 1, minWidth: 0, minHeight: 480, p: 3, display: 'flex', flexDirection: 'column' }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ minHeight: 22 }}>
                <Typography variant="overline" sx={{ fontSize: '0.6875rem', fontWeight: 500, color: 'text.secondary' }}>{tier.name}</Typography>
                {tier.popular && <Chip label="POPULAR" size="small" color="warning" sx={{ height: 19, fontSize: '0.5625rem', bgcolor: 'warning.light', color: 'warning.dark' }} />}
              </Stack>
              <Box sx={{ height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 1 }}>
                <ImageSlot id={tier.imageId} width={72} height={80} shape="rect" compact />
              </Box>
              <Stack direction="row" alignItems="baseline" spacing={0.75} sx={{ mt: 1.5, mb: 2.5 }}>
                {tier.suffix && <Typography variant="body2" sx={{ fontWeight: 600 }}>$</Typography>}
                <Typography variant="h2" sx={{ fontSize: tier.suffix ? '2.5rem' : '2.5rem', lineHeight: 1, fontWeight: 500 }}>
                  {tier.price}
                </Typography>
                {tier.suffix && <Typography variant="body2" color="text.secondary">{tier.suffix}</Typography>}
              </Stack>
              <Stack spacing={1.6} sx={{ flex: 1 }}>
                {tier.features.map((feature) => (
                  <Stack direction="row" alignItems="center" spacing={1.25} key={feature.label}>
                    {feature.included ? <IconCheck size={16} stroke={2} color="var(--mui-palette-primary-main)" /> : <IconX size={15} stroke={1.8} color="var(--mui-palette-text-disabled)" />}
                    <Typography variant="body2" color={feature.included ? 'text.primary' : 'text.disabled'}>{feature.label}</Typography>
                  </Stack>
                ))}
              </Stack>
              <Button variant="contained" fullWidth sx={{ mt: 2.5 }} onClick={() => setYearly((current) => current)}>
                Choose {tier.name.charAt(0) + tier.name.slice(1).toLowerCase()}
              </Button>
            </Card>
          ))}
        </Stack>
      </Box>
    </PageContainer>
  );
};

export default PricingPage;
