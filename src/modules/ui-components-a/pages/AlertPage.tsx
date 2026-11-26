/**
 * AlertPage — filled, outlined, description, action, and transition alerts.
 * -----------------------------------------------------------------------------
 * Reference: 111 (top), 112–113 (scrolled)
 * [measured] Page content is a 938px card with 24px section insets; standard
 * alert rows are 40px high with 7px vertical gaps and 16px radius, while the
 * description rows are 54px high. Customise the examples
 * in data/uiComponentsData.ts and keep the route page's section order intact.
 */
import { useState } from 'react';
import { Alert, AlertTitle, Button, Stack, Typography } from '@mui/material';
import { PageContainer, Breadcrumb, ParentCard } from '@/components/shared';
import { SolarIcon } from '@/icons';
import DemoCard from '../components/DemoCard';
import { alertCopy, type AlertTone } from '../data/uiComponentsData';

const tones: AlertTone[] = ['error', 'warning', 'info', 'success'];
const iconByTone: Record<AlertTone, 'solar:danger-triangle-line-duotone' | 'solar:info-circle-line-duotone' | 'solar:check-circle-line-duotone'> = {
  error: 'solar:info-circle-line-duotone',
  warning: 'solar:danger-triangle-line-duotone',
  info: 'solar:info-circle-line-duotone',
  success: 'solar:check-circle-line-duotone',
};

const toneLabel: Record<AlertTone, string> = { error: 'Error', warning: 'Warning', info: 'Info', success: 'Success' };

const AlertIcon = ({ tone }: { tone: AlertTone }) => <SolarIcon icon={iconByTone[tone]} size={20} />;

const AlertRows = ({ variant = 'filled', withDescription = false }: { variant?: 'filled' | 'outlined'; withDescription?: boolean }) => (
  <Stack spacing={1}>
    {tones.map((tone) => (
      <Alert
        key={`${variant}-${tone}-${withDescription}`}
        severity={tone}
        variant={variant}
        icon={<AlertIcon tone={tone} />}
        sx={{
          minHeight: withDescription ? 54 : 40,
          py: withDescription ? 0.5 : 0,
          alignItems: withDescription ? 'flex-start' : 'center',
          '& .MuiAlert-icon': { mt: withDescription ? 0.25 : 0 },
          '& .MuiAlert-message': { py: withDescription ? 0 : 0.15, width: '100%' },
        }}
      >
        {withDescription ? <><AlertTitle sx={{ mb: 0, fontSize: 13, lineHeight: 1.35 }}>{toneLabel[tone]}</AlertTitle><Typography variant="caption">{alertCopy[tone]}</Typography></> : alertCopy[tone]}
      </Alert>
    ))}
  </Stack>
);

const AlertPage = () => {
  const [open, setOpen] = useState(true);
  return (
    <PageContainer title="Alert" description="Spike Admin alert component examples">
      <Breadcrumb title="Alert" items={[{ to: '/', title: 'Home' }, { title: 'Alert' }]} />
      <ParentCard title="Alert" contentSx={{ p: 3 }}>
        <Stack spacing={2.5}>
          <DemoCard title="Filled">
            <AlertRows />
          </DemoCard>
          <DemoCard title="Outlined">
            <AlertRows variant="outlined" />
          </DemoCard>
          <DemoCard title="Description">
            <AlertRows withDescription />
          </DemoCard>
          <DemoCard title="Action">
            <Stack spacing={1}>
              <Alert severity="warning" icon={<AlertIcon tone="warning" />} sx={{ minHeight: 40, py: 0 }}>
                {alertCopy.success}
              </Alert>
              <Alert severity="info" icon={<AlertIcon tone="info" />} action={<Button color="inherit" size="small" onClick={() => undefined}>UNDO</Button>} sx={{ minHeight: 40, py: 0 }}>
                {alertCopy.success}
              </Alert>
            </Stack>
          </DemoCard>
          <DemoCard title="Transition">
            <Stack spacing={1} alignItems="flex-start">
              {open ? (
                <Alert severity="info" icon={<AlertIcon tone="info" />} onClose={() => setOpen(false)} sx={{ width: '100%', minHeight: 40, py: 0 }}>
                  Close me!
                </Alert>
              ) : <Button disabled={false} size="small" variant="text" onClick={() => setOpen(true)}>Re-open</Button>}
            </Stack>
          </DemoCard>
        </Stack>
      </ParentCard>
    </PageContainer>
  );
};

export default AlertPage;
