/**
 * DialogPage — interactive dialog launchers matching the reference grid.
 * -----------------------------------------------------------------------------
 * Reference: 118
 * [measured] Three columns, 24px gaps, 56px panel headers. Buttons span the
 * panel's content width. Customise dialog copy and max width in this file.
 */
import { useState } from 'react';
import { Button, Dialog, DialogActions, DialogContent, DialogTitle, Stack, TextField, Typography, Box } from '@mui/material';
import { PageContainer, Breadcrumb, ParentCard } from '@/components/shared';
import DemoCard from '../components/DemoCard';
import { dialogButtons } from '../data/uiComponentsData';

type DialogKind = (typeof dialogButtons)[number]['title'] | 'Scroll with Paper' | 'Scroll with Body' | 'Responsive Dialog';

const DialogPage = () => {
  const [open, setOpen] = useState<DialogKind | null>(null);
  const close = () => setOpen(null);
  const openDialog = (kind: DialogKind) => setOpen(kind);
  return (
    <PageContainer title="Dialog" description="Spike Admin dialog component examples">
      <Breadcrumb title="Dialog" items={[{ to: '/', title: 'Home' }, { title: 'Dialog' }]} />
      <ParentCard title="Dialog" contentSx={{ p: 3 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2.5 }}>
          {dialogButtons.map((item) => <DemoCard key={item.title} title={item.title} contentSx={{ minHeight: item.title === 'Simple' ? 70 : 70 }}><Button fullWidth variant="contained" color={item.color} onClick={() => openDialog(item.title)}>{item.label}</Button>{item.title === 'Simple' && <Typography variant="caption" sx={{ display: 'block', textAlign: 'center', mt: 0.5 }}>Selected: SmithRocky@gmail.com</Typography>}</DemoCard>)}
          <DemoCard title="Scrolling Content"><Stack spacing={1}><Button fullWidth variant="contained" color="success" onClick={() => openDialog('Scroll with Paper')}>Scroll with Paper</Button><Button fullWidth variant="contained" color="secondary" onClick={() => openDialog('Scroll with Body')}>Scroll with Body</Button></Stack></DemoCard>
          <DemoCard title="Responsive Fullscreen"><Button fullWidth variant="contained" color="warning" onClick={() => openDialog('Responsive Dialog')}>Open Responsive Dialog</Button></DemoCard>
        </Box>
      </ParentCard>
      <Dialog open={Boolean(open)} onClose={close} fullScreen={open === 'Full screen'} maxWidth={open === 'Max width' ? 'md' : 'sm'} fullWidth scroll={open === 'Scroll with Body' ? 'body' : 'paper'}>
        <DialogTitle>{open} Dialog</DialogTitle>
        <DialogContent dividers>
          {open === 'Form' ? <Stack spacing={2} sx={{ pt: 1 }}><TextField label="Name" fullWidth /><TextField label="Email" fullWidth /></Stack> : <Stack spacing={2}><Typography>This is a {open?.toLowerCase()} dialog.</Typography>{(open === 'Scroll with Paper' || open === 'Scroll with Body') && Array.from({ length: 8 }, (_, i) => <Typography key={i} variant="body2">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex.</Typography>)}</Stack>}
        </DialogContent>
        <DialogActions><Button onClick={close}>Close</Button></DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default DialogPage;
