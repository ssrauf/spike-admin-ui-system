/**
 * AuthPages — login, forgot-password and two-step verification compositions.
 * ----------------------------------------------------------------------------
 * Reference: 136–140. [measured] auth1 cards use a left illustration column
 * and right form column; auth2 cards collapse to a 366px centered card.
 * Customise: page-specific copy stays beside its form, while shared geometry
 * is controlled by AuthShell and the LoginForm components.
 */
import { useState } from 'react';
import { Box, Button, Link, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import { CustomTextField } from '@/components/forms/theme-elements';
import AuthShell, { AuthBrand, AuthIllustration } from '../components/AuthShell';
import LoginForm from '../components/LoginForm';

export const LoginPage = ({ compact = false }: { compact?: boolean }) => (
  <AuthShell variant={compact ? 'compact' : 'login'}>
    {compact ? (
      <Box sx={{ p: 4, pt: 5.5 }}>
        <AuthBrand centered />
        <Box sx={{ mt: 4.25 }}><LoginForm compact /></Box>
      </Box>
    ) : (
      <Box sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', height: 710 }}>
        <Box sx={{ minWidth: 0, p: '36px 20px 20px 67px', display: 'flex', flexDirection: 'column' }}>
          <AuthBrand />
          <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 2 }}><AuthIllustration width={490} height={450} /></Box>
        </Box>
        <Box sx={{ minWidth: 0, p: '88px 67px 50px 40px', display: 'flex', alignItems: 'center' }}>
          <Box sx={{ width: '100%' }}>
            <Typography variant="h4" sx={{ fontSize: '1.875rem', mb: 0.75 }}>Welcome to Spike Admin</Typography>
            <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary', mb: 2.75 }}>Your Admin Dashboard</Typography>
            <LoginForm />
          </Box>
        </Box>
      </Box>
    )}
  </AuthShell>
);

export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  return (
    <AuthShell variant="wide" logoInside>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', height: 692 }}>
        <Box sx={{ minWidth: 0, pt: '70px', pl: '90px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><AuthIllustration width={490} height={450} /></Box>
        <Box sx={{ minWidth: 0, pl: 7, pr: 7, pt: '92px', display: 'flex', alignItems: 'flex-start' }}>
          <Stack spacing={1.5} sx={{ width: '100%' }}>
            <Typography variant="h5" sx={{ fontSize: '1.5rem' }}>Forgot your password?</Typography>
            <Typography sx={{ fontSize: '1rem', color: 'text.secondary', lineHeight: 1.6, maxWidth: 520 }}>Please enter the email address associated with your account and<br />We will email you a link to reset your password.</Typography>
            <Box sx={{ pt: 0.75 }}>
              <Typography component="label" htmlFor="email" sx={{ display: 'block', mb: 0.75, fontSize: '0.875rem', fontWeight: 600 }}>Email Address</Typography>
              <CustomTextField id="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} fullWidth />
            </Box>
            <Button variant="contained" fullWidth sx={{ minHeight: 44 }}>Forgot Password</Button>
            <Button component={RouterLink} to="/auth/auth1/login" fullWidth sx={{ minHeight: 38, bgcolor: 'info.light', color: 'info.main', '&:hover': { bgcolor: 'info.light' } }}>Back to Login</Button>
          </Stack>
        </Box>
      </Box>
    </AuthShell>
  );
};

const OtpFields = () => {
  const [code, setCode] = useState(['', '', '', '', '', '']);
  return (
    <Stack direction="row" spacing={1.5} sx={{ width: '100%', minWidth: 0 }}>
      {code.map((value, index) => (
        <CustomTextField key={index} value={value} onChange={(event) => setCode((old) => old.map((item, itemIndex) => itemIndex === index ? event.target.value.slice(-1) : item))} inputProps={{ maxLength: 1, 'aria-label': `Security code digit ${index + 1}` }} sx={{ flex: 1, minWidth: 0, '& .MuiOutlinedInput-input': { textAlign: 'center', px: 0, py: 1.25 } }} />
      ))}
    </Stack>
  );
};

export const TwoStepsPage = ({ compact = false }: { compact?: boolean }) => (
  <AuthShell variant={compact ? 'compact' : 'wide'} logoInside={!compact}>
    {compact ? (
      <Box sx={{ p: 3.25, pt: 5.5 }}>
        <AuthBrand centered />
        <TwoStepForm compact />
      </Box>
    ) : (
      <Box sx={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', height: 692 }}>
        <Box sx={{ minWidth: 0, pt: '70px', pl: '90px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><AuthIllustration width={490} height={450} /></Box>
        <Box sx={{ minWidth: 0, pl: 7, pr: 7, pt: '92px' }}><TwoStepForm /></Box>
      </Box>
    )}
  </AuthShell>
);

const TwoStepForm = ({ compact = false }: { compact?: boolean }) => (
  <Stack spacing={compact ? 1.35 : 1.5} sx={{ width: '100%' }}>
    <Typography variant="h5" sx={{ fontSize: '1.5rem', textAlign: compact ? 'center' : 'start' }}>Two Step Verification</Typography>
    <Typography sx={{ fontSize: '1rem', color: 'text.secondary', lineHeight: 1.55, textAlign: compact ? 'center' : 'start' }}>We sent a verification code to your mobile. Enter the<br />code from the mobile in the field below.</Typography>
    <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, textAlign: compact ? 'center' : 'start' }}>******1234</Typography>
    <Box sx={{ pt: compact ? 4 : 4.5 }}>
      <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, mb: 0.75 }}>Type your 6 digits security code</Typography>
      <OtpFields />
    </Box>
    <Button variant="contained" fullWidth sx={{ minHeight: 44 }}>Verify My Account</Button>
    <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary' }}>Didn't get the code?{' '}<Link component={RouterLink} to="/auth/auth1/two-steps" underline="none">Resend</Link></Typography>
  </Stack>
);
