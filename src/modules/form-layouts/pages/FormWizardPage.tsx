/**
 * FormWizardPage — three-step account/profile/finish wizard.
 * ----------------------------------------------------------------------------
 * Reference: 070. [measured] stepper sits 28px below the card divider and the
 * action row is 48px below the final field. Customise step labels in data/forms.
 */
import { useState } from 'react';
import { Box, Button, Card, Divider, Stack, Typography } from '@mui/material';
import { PageContainer, Breadcrumb } from '@/components/shared';
import { Field } from '../components/FormPrimitives';
import { wizardSteps } from '../data/forms';

export default function FormWizardPage() {
  const [step, setStep] = useState(0);
  return (
    <PageContainer title="Form Wizard" description="Spike Admin form wizard">
      <Box sx={{ width: '100%' }}>
        <Breadcrumb title="Form Wizard" items={[{ title: 'this is Form Wizard page' }]} />
        <Card sx={{ p: 0 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2.5, py: 1.65, minHeight: 56 }}>
            <Typography variant="h6" sx={{ fontSize: '0.95rem' }}>Form Wizard</Typography><Typography variant="body2">〈/〉</Typography>
          </Stack>
          <Divider />
          <Box sx={{ p: 3 }}>
            <Stack direction="row" alignItems="center" sx={{ mb: 4.25 }}>
              {wizardSteps.map((label, index) => (
                <Stack key={label} direction="row" alignItems="center" sx={{ flex: index < wizardSteps.length - 1 ? 1 : 0 }}>
                  <Box sx={{ width: 20, height: 20, borderRadius: '50%', bgcolor: index === step ? 'primary.main' : 'grey.300', color: index === step ? 'primary.contrastText' : 'text.secondary', display: 'grid', placeItems: 'center', fontSize: 11 }}>{index + 1}</Box>
                  <Typography variant="caption" sx={{ ml: 0.75, whiteSpace: 'nowrap' }}>{label}{index === 1 && <><br /><span>Optional</span></>}</Typography>
                  {index < wizardSteps.length - 1 && <Divider sx={{ flex: 1, mx: 1.25 }} />}
                </Stack>
              ))}
            </Stack>
            {step === 0 && <><Field expanded label="Name" /><Field expanded label="Email" /><Field expanded label="Password" type="password" /></>}
            {step === 1 && <><Field expanded label="Company" /><Field expanded label="Job title" /><Field expanded label="About you" multiline rows={3} /></>}
            {step === 2 && <Typography sx={{ py: 6, textAlign: 'center' }}>All details are ready to finish.</Typography>}
            <Stack direction="row" justifyContent="space-between" sx={{ mt: 2.5 }}>
              <Button size="small" variant="contained" disabled={step === 0} onClick={() => setStep((current) => Math.max(0, current - 1))}>Back</Button>
              <Button size="small" variant="contained" color={step === 2 ? 'success' : 'inherit'} onClick={() => setStep((current) => Math.min(2, current + 1))}>{step === 2 ? 'Finish' : 'Next'}</Button>
            </Stack>
          </Box>
        </Card>
      </Box>
    </PageContainer>
  );
}
