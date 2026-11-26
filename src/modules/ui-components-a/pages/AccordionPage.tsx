/**
 * AccordionPage — basic and controlled accordion examples.
 * -----------------------------------------------------------------------------
 * Reference: 114
 * [measured] Outer card 24px inset; basic rows have 52px headers and a 1px
 * divider. Customise copy and controlled rows in this file.
 */
import { useState } from 'react';
import { Accordion, AccordionDetails, AccordionSummary, Box, Stack, Typography } from '@mui/material';
import { IconChevronDown, IconChevronUp } from '@/icons';
import { PageContainer, Breadcrumb, ParentCard } from '@/components/shared';
import DemoCard from '../components/DemoCard';

const BasicAccordion = () => {
  const [expanded, setExpanded] = useState<string | false>('panel1');
  return (
    <Stack spacing={0}>
      <Accordion expanded={expanded === 'panel1'} onChange={(_, value) => setExpanded(value ? 'panel1' : false)}>
        <AccordionSummary expandIcon={expanded === 'panel1' ? <IconChevronUp size={18} /> : <IconChevronDown size={18} />}>
          <Typography fontWeight={600}>Accordion1</Typography>
        </AccordionSummary>
        <AccordionDetails sx={{ pt: 0 }}>
          <Typography variant="body2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo lobortis eget.</Typography>
        </AccordionDetails>
      </Accordion>
      <Accordion expanded={expanded === 'panel2'} onChange={(_, value) => setExpanded(value ? 'panel2' : false)}>
        <AccordionSummary expandIcon={<IconChevronDown size={18} />}><Typography fontWeight={600}>Accordion 2</Typography></AccordionSummary>
      </Accordion>
      <Accordion disabled>
        <AccordionSummary expandIcon={<IconChevronDown size={18} />}><Typography>Disabled Accordion</Typography></AccordionSummary>
      </Accordion>
    </Stack>
  );
};

const ControlledAccordion = () => {
  const [expanded, setExpanded] = useState('general');
  const rows = [
    ['general', 'General settings', 'I am an accordion'],
    ['users', 'Users', 'You are currently not an owner'],
    ['advanced', 'Advanced settings', 'Filtering has been entirely disabled for whole web server'],
    ['personal', 'Personal data', ''],
  ];
  return (
    <Stack spacing={0}>
      {rows.map(([id, title, description]) => (
        <Accordion key={id} expanded={expanded === id} onChange={() => setExpanded(expanded === id ? '' : id)}>
          <AccordionSummary expandIcon={expanded === id ? <IconChevronUp size={18} /> : <IconChevronDown size={18} />}>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '250px 1fr' }, width: '100%', gap: 2 }}>
              <Typography fontWeight={600}>{title}</Typography><Typography variant="body2" color="text.secondary">{description}</Typography>
            </Box>
          </AccordionSummary>
        </Accordion>
      ))}
    </Stack>
  );
};

const AccordionPage = () => (
  <PageContainer title="Accordion" description="Spike Admin accordion component examples">
    <Breadcrumb title="Accordion" items={[{ to: '/', title: 'Home' }, { title: 'Accordion' }]} />
    <ParentCard title="Accordion" contentSx={{ p: 3 }}>
      <Stack spacing={2.5}>
        <DemoCard title="Basic"><BasicAccordion /></DemoCard>
        <DemoCard title="Controlled"><ControlledAccordion /></DemoCard>
      </Stack>
    </ParentCard>
  </PageContainer>
);

export default AccordionPage;
