/**
 * FaqPage — centred accordion list and support CTA.
 * -----------------------------------------------------------------------------
 * Reference: 022. [measured] the FAQ column is ~615px wide, with 48px closed
 * rows and a 90px first answer; the pale support panel begins below the list.
 * Customise questions and answers in data/faq.ts and support slots in images.ts.
 */
import { useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Box, Button, Card, Stack, Typography } from '@mui/material';
import { IconChevronDown, IconChevronUp } from '@/icons';
import { Breadcrumb, PageContainer } from '@/components/shared';
import ImageSlot from '@/components/shared/ImageSlot';
import { faqItems } from '../data/faq';

const FaqPage = () => {
  const [expanded, setExpanded] = useState(0);
  return (
    <PageContainer title="FAQ" description="Frequently asked questions about the admin dashboard.">
      <Breadcrumb title="FAQ" items={[{ to: '/', title: 'Home' }, { title: 'FAQ' }]} />
      <Box sx={{ maxWidth: 768, mx: 'auto' }}>
        <Typography variant="h4" align="center" sx={{ fontSize: '1.375rem' }}>Frequently asked questions</Typography>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mt: 0.5, mb: 3 }}>Get to know more about ready-to-use admin dashboard templates</Typography>
        <Card sx={{ maxWidth: 615, mx: 'auto', overflow: 'hidden' }}>
          {faqItems.map((item, index) => {
            const open = expanded === index;
            return (
              <Accordion key={item.question} disableGutters expanded={open} onChange={() => setExpanded(open ? -1 : index)} sx={{ '&.Mui-expanded': { my: 0 }, '&:not(:last-child)': { borderBottom: 1, borderColor: 'divider' } }}>
                <AccordionSummary expandIcon={open ? <IconChevronUp size={17} /> : <IconChevronDown size={17} />} sx={{ minHeight: 48, px: 3, '& .MuiAccordionSummary-content': { my: 1.5 } }}>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>{item.question}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 3, pt: 0.25, pb: 2.1 }}>
                  <Typography variant="body1" color="text.secondary" sx={{ lineHeight: 1.65 }}>{item.answer}</Typography>
                </AccordionDetails>
              </Accordion>
            );
          })}
        </Card>
        <Box sx={{ bgcolor: 'info.light', borderRadius: 2, mt: 5.5, py: 4.25, px: 3, textAlign: 'center' }}>
          <Stack direction="row" justifyContent="center" sx={{ mb: 2 }}>
            {(['one', 'two', 'three'] as const).map((name, index) => (
              <ImageSlot key={name} id={`account-pricing-faq.faq.support-avatar-${name}`} width={34} height={34} shape="circle" compact sx={{ ml: index === 0 ? 0 : -0.5, border: 2, borderColor: 'info.light' }} />
            ))}
          </Stack>
          <Typography variant="h4" sx={{ fontSize: '1.25rem' }}>Still have questions</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>Can&apos;t find the answer you&apos;re looking for? Please chat to our friendly team.</Typography>
          <Button variant="contained" size="small" sx={{ mt: 2.25 }}>Chat with us</Button>
        </Box>
      </Box>
    </PageContainer>
  );
};

export default FaqPage;
