/**
 * FormValidationPage — sign-up and sign-in validation examples.
 * ----------------------------------------------------------------------------
 * Reference: 071. [measured] two 1:1 cards at 20px gap, 30px content padding;
 * lower On Leave and Select examples begin at the viewport fold. Customise the
 * validation copy or field rules in this page without changing shell code.
 */
import { useState } from 'react';
import { Alert, Box, Button, Card, Checkbox, FormControlLabel, Link, Stack, Typography } from '@mui/material';
import { PageContainer, Breadcrumb } from '@/components/shared';
import { SpikeLogoMark } from '@/icons';
import { Field, FormCard } from '../components/FormPrimitives';

const BrandTitle = () => <Stack direction="row" alignItems="center" spacing={1}><SpikeLogoMark size={30} /><Typography variant="h5" sx={{ fontSize: '1.25rem', fontWeight: 600 }}>Spike Admin</Typography></Stack>;

const RememberRow = ({ checked = true }: { checked?: boolean }) => <Stack direction="row" justifyContent="space-between" alignItems="center"><FormControlLabel control={<Checkbox size="small" defaultChecked={checked} />} label={<Typography variant="body2" sx={{ fontSize: '0.75rem' }}>Remember this Device</Typography>} /><Link href="#" underline="hover" sx={{ fontSize: '0.75rem' }}>Forgot Password ?</Link></Stack>;

const SignupCard = () => <Card sx={{ p: 3 }}><BrandTitle /><Box sx={{ mt: 6 }}><Field expanded label="Name" /><Field expanded label="Email" /><Field expanded label="Password" type="password" /><Field expanded label="Confirm Password" type="password" /><RememberRow /><Button size="small" variant="contained" sx={{ mt: 1.25 }}>Sign Up</Button></Box></Card>;
const SigninCard = () => <Card sx={{ p: 3 }}><BrandTitle /><Box sx={{ mt: 6 }}><Field expanded label="Email Address" /><Field expanded label="Password" /><RememberRow /><Button size="small" variant="contained" sx={{ mt: 1.25 }}>Sign In</Button></Box></Card>;

export default function FormValidationPage() {
  const [showMessage, setShowMessage] = useState(false);
  return (
    <PageContainer title="Form Validation" description="Spike Admin form validation examples">
      <Box sx={{ width: '100%' }}>
        <Breadcrumb title="Form Validation" items={[{ to: '/', title: 'Home' }, { title: 'Form Validation' }]} />
        <Stack spacing={2.5}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5} alignItems="stretch">
            <Box sx={{ flex: 1 }}><SignupCard /></Box><Box sx={{ flex: 1 }}><SigninCard /></Box>
          </Stack>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={2.5}>
            <Box sx={{ flex: 1 }}><FormCard title="On Leave"><Alert severity="warning" action={<Button size="small" onClick={() => setShowMessage(!showMessage)}>Close</Button>}>You are currently on leave.</Alert>{showMessage && <Typography variant="body2" sx={{ mt: 2 }}>Thanks for checking.</Typography>}</FormCard></Box>
            <Box sx={{ flex: 1 }}><FormCard title="Select"><Field label="Choose an option" placeholder="Select" /></FormCard></Box>
          </Stack>
        </Stack>
      </Box>
    </PageContainer>
  );
}
