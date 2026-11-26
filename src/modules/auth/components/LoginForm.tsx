/**
 * LoginForm — social buttons, credentials and account links shared by auth1
 * and auth2 login screens.
 * ----------------------------------------------------------------------------
 * Reference: 136, 137. [measured] social row 2 equal buttons; fields 44px
 * high; primary action full width; remember/forgot row sits 16px above it.
 * Customise: labels and destination hrefs are kept here so both compositions
 * stay text-identical while their outer card geometry remains independent.
 */
import { useState } from 'react';
import { Box, Button, Checkbox, Divider, Link, Stack, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import { CustomTextField } from '@/components/forms/theme-elements';

const SocialButton = ({ provider }: { provider: 'Google' | 'FB' }) => (
  <Button variant="outlined" fullWidth sx={{ borderColor: 'divider', color: 'text.secondary', bgcolor: 'background.paper', fontSize: '0.875rem', whiteSpace: 'nowrap', minWidth: 0, minHeight: 44, px: 1.25 }}>
    <Box component="span" sx={{ mr: 1, fontWeight: 700, fontSize: '1rem', color: provider === 'Google' ? 'error.main' : 'primary.main' }}>{provider === 'Google' ? 'G' : 'f'}</Box>
    Sign in with {provider}
  </Button>
);

const LoginForm = ({ compact = false }: { compact?: boolean }) => {
  const [remember, setRemember] = useState(true);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  return (
    <Stack spacing={compact ? 1.5 : 1.75}>
      <Stack direction="row" spacing={1.75}>
        <SocialButton provider="Google" />
        <SocialButton provider="FB" />
      </Stack>
      <Divider sx={{ '&:before, &:after': { borderColor: 'divider' }, color: 'text.primary', fontSize: '0.875rem' }}>or sign in with</Divider>
      <Box>
        <Typography component="label" htmlFor="username" sx={{ display: 'block', mb: 0.75, fontSize: '0.875rem', fontWeight: 600 }}>Username</Typography>
        <CustomTextField id="username" value={username} onChange={(event) => setUsername(event.target.value)} fullWidth inputProps={{ 'aria-label': 'Username' }} />
      </Box>
      <Box>
        <Typography component="label" htmlFor="password" sx={{ display: 'block', mb: 0.75, fontSize: '0.875rem', fontWeight: 600 }}>Password</Typography>
        <CustomTextField id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} fullWidth inputProps={{ 'aria-label': 'Password' }} />
      </Box>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: -0.25 }}>
        <Stack direction="row" alignItems="center" spacing={0.25}>
          <Checkbox checked={remember} onChange={(event) => setRemember(event.target.checked)} size="small" sx={{ p: 0, mr: 0.5 }} />
          <Typography sx={{ fontSize: '0.875rem', color: 'text.secondary', whiteSpace: 'nowrap' }}>Remember this Device</Typography>
        </Stack>
        <Link component={RouterLink} to="/auth/auth1/forgot-password" underline="none" sx={{ fontSize: '0.875rem', whiteSpace: 'nowrap' }}>Forgot Password ?</Link>
      </Stack>
      <Button variant="contained" fullWidth sx={{ minHeight: 44, mt: 0.25 }}>Sign In</Button>
      <Typography align="center" sx={{ fontSize: '0.875rem', color: 'text.primary', pt: compact ? 0.5 : 0.75 }}>
        New to Spike?{' '}
        <Link component={RouterLink} to="/auth/auth1/register" underline="none">Create an account</Link>
      </Typography>
    </Stack>
  );
};

export default LoginForm;
