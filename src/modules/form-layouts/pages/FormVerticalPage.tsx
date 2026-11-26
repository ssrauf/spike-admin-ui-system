/**
 * FormVerticalPage — two-column vertical form examples.
 * ----------------------------------------------------------------------------
 * Reference: 069. [measured] title breadcrumb 68px tall; two equal cards with
 * 20px gap; fields are compact 36px high with 14px vertical rhythm.
 * Customise: change fixture values in data/forms.ts or swap icons in FormIcon.
 */
import { Box, Button, Stack, Typography } from '@mui/material';
import { PageContainer, Breadcrumb } from '@/components/shared';
import { Field, FormCard, FormIcon } from '../components/FormPrimitives';
import { verticalFields } from '../data/forms';

const VerticalFields = ({ icons = false }: { icons?: boolean }) => (
  <>
    {verticalFields.map((field, index) => (
      <Field compact key={field.label} label={field.label} value={field.value} startIcon={icons ? <FormIcon kind={index === 0 ? 'user' : index === 1 ? 'building' : index === 2 ? 'mail' : 'phone'} /> : undefined} endText={field.label === 'Email' ? '@example.com' : undefined} />
    ))}
    <Field compact label="Message" value="Hi, Do you have a moment to talk Joe?" multiline rows={2} startIcon={icons ? <FormIcon kind="message" /> : undefined} />
    <Button size="small" variant="contained">Send</Button>
  </>
);

export default function FormVerticalPage() {
  return (
    <PageContainer title="Vertical Form" description="Spike Admin vertical form examples">
      <Box sx={{ width: '100%' }}>
        <Breadcrumb title="Vertical Form" items={[{ to: '/', title: 'Home' }, { title: 'Vertical Form' }]} />
        <Stack spacing={2.5} sx={{ pt: 1 }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5} alignItems="stretch">
            <Box sx={{ flex: 1 }}><FormCard title="Basic Layout"><VerticalFields /></FormCard></Box>
            <Box sx={{ flex: 1 }}><FormCard title="Basic with Icons"><VerticalFields icons /></FormCard></Box>
          </Stack>
          <FormCard title="Multi Column with Form Separator">
            <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5}>
              <Box sx={{ flex: 1 }}><Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>Personal Information</Typography><Field compact label="First Name" /><Field compact label="Last Name" /></Box>
              <Box sx={{ flex: 1 }}><Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>Contact Information</Typography><Field compact label="Email" /><Field compact label="Phone No" /></Box>
            </Stack>
          </FormCard>
        </Stack>
      </Box>
    </PageContainer>
  );
}
