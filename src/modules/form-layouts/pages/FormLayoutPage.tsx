/**
 * FormLayoutPage — ordinary, variant, default, readonly, disabled and icon forms.
 * ----------------------------------------------------------------------------
 * Reference: 064–068 (light). The captures are one long page at different scroll
 * positions. [measured] content column ~940px; card gap 20px; headers 56px.
 * Customise: edit the local fixture values in data/forms.ts and the card spacing
 * in components/FormPrimitives.tsx.
 */
import { Box, Button, MenuItem, Select, Stack, Typography } from '@mui/material';
import { PageContainer, Breadcrumb } from '@/components/shared';
import { Actions, CheckLine, Field, FormCard, FormIcon } from '../components/FormPrimitives';

const PageFrame = ({ children }: { children: React.ReactNode }) => (
  <PageContainer title="Form Layout" description="Spike Admin form layout examples">
    <Box sx={{ width: '100%' }}>
      <Breadcrumb title="Form Layouts" items={[{ to: '/', title: 'Home' }, { title: 'Form Layouts' }]} />
      <Stack spacing={2.5} sx={{ pt: 0.375 }}>{children}</Stack>
    </Box>
  </PageContainer>
);

const OrdinaryForm = () => (
  <FormCard title="Ordinary Form">
    <Field label="Email" helperText="We'll never share your email with anyone else." />
    <Field label="Password" type="password" />
    <CheckLine>Check Me Out!</CheckLine>
    <Button size="small" variant="contained">Submit</Button>
  </FormCard>
);

const InputVariants = () => (
  <FormCard title="Input Variants">
    <Field label="Success Input" value="Success value" />
    <Field label="Error Input" error />
    <Field label="Input with Error text" error helperText="incorrect entry." />
  </FormCard>
);

const DefaultForm = () => (
  <FormCard title="Default Form">
    <Field label="Default Text" value="George deo" />
    <Field label="Email" />
    <Field label="Password" type="password" />
    <Field label="Textarea" multiline rows={4} />
    <Field label="Read Only" value="Hello World" readOnly />
    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 8, rowGap: 0.2, mb: 1.25 }}>
      <CheckLine>Check this custom checkbox</CheckLine><CheckLine>Toggle this custom radio</CheckLine>
      <CheckLine>Check this custom checkbox</CheckLine><CheckLine>Toggle this custom radio</CheckLine>
      <CheckLine>Check this custom checkbox</CheckLine><CheckLine>Toggle this custom radio</CheckLine>
    </Box>
    <Typography variant="body2" sx={{ fontWeight: 600, mb: 0.75 }}>Select</Typography>
    <Select fullWidth defaultValue="">
      <MenuItem value="">Select</MenuItem><MenuItem value="one">One</MenuItem>
    </Select>
    <Box sx={{ mt: 2 }}><Actions /></Box>
  </FormCard>
);

const ReadonlyForm = () => (
  <FormCard title="Readonly Form">
    <Field label="Name" value="Wrappixel" readOnly />
    <Field label="Email" value="info@wrappixel.com" helperText="We'll never share your email with anyone else." readOnly />
    <Field label="Password" value="passwordpassword" type="password" readOnly />
    <Button size="small" variant="contained">Submit</Button>
  </FormCard>
);

const DisabledForm = () => (
  <FormCard title="Disabled Form">
    <Field label="Name" disabled />
    <Field label="Email" disabled />
    <Field label="Password" type="password" disabled />
    <Button size="small" variant="contained" disabled>Submit</Button>
  </FormCard>
);

const IconForm = ({ right = false }: { right?: boolean }) => (
  <FormCard title={right ? 'Form with Right Icon' : 'Form with Left Icon'}>
    <Field label="Username" placeholder="Username" startIcon={!right ? <FormIcon kind="user" /> : undefined} endIcon={right ? <FormIcon kind="user" /> : undefined} />
    <Field label="Email" placeholder="Email" startIcon={!right ? <FormIcon kind="mail" /> : undefined} endIcon={right ? <FormIcon kind="mail" /> : undefined} />
    <Field label="Password" placeholder="Password" type="password" startIcon={!right ? <FormIcon kind="lock" /> : undefined} endIcon={right ? <FormIcon kind="lock" /> : undefined} />
    <Field label="Confirm Password" placeholder="Confirm Password" type="password" startIcon={!right ? <FormIcon kind="lock" /> : undefined} endIcon={right ? <FormIcon kind="lock" /> : undefined} />
    <CheckLine>Remember Me!</CheckLine>
    <Stack direction="row" spacing={1.25} sx={{ mt: 1.25 }}><Button size="small" variant="contained">Submit</Button><Button size="small" variant="contained" color="error">Cancel</Button></Stack>
  </FormCard>
);

export default function FormLayoutPage() {
  return <PageFrame>
    <OrdinaryForm />
    <InputVariants />
    <DefaultForm />
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5} alignItems="stretch">
      <Box sx={{ flex: 1 }}><ReadonlyForm /></Box><Box sx={{ flex: 1 }}><DisabledForm /></Box>
    </Stack>
    <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5} alignItems="stretch">
      <Box sx={{ flex: 1 }}><IconForm /></Box><Box sx={{ flex: 1 }}><IconForm right /></Box>
    </Stack>
  </PageFrame>;
}
