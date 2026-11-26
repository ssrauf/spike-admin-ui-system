/**
 * Authentication cards — Materialm "Login" and "Register".
 * ----------------------------------------------------------------------------
 * <LoginCard />     Username · Password · "Remeber this Device" (typo kept from the original) ·
 *                   "Forgot Password ?" · pill "Sign In" · "New to Materialm ? Create an account"
 * <RegisterCard />  Name · Email Address · Password · pill "Sign up" · "Already have an Account? Sign In"
 *
 * Both sit in a 450px wide, 24px-radius elevated card (inner padding 32px), logo centred on top,
 * on the gradient background supplied by <AuthLayout/> (layout/MaterialmLayout.tsx).
 * <LabeledField/> = the Vuetify "label above outlined field" pattern: 14px/500 label with 4px gap,
 * 48px high outlined input, 8px radius, #e0e6eb border, blue 1px focus ring.
 *
 * Wiring: forms only call `onSubmit` (no backend). Default behaviour navigates to the dashboard.
 */
import { useState, type FormEvent, type ReactNode } from 'react';
import { Box, Card, Checkbox, FormControlLabel, InputBase, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router';
import { MM } from '../../theme/tokens';
import { MM_BASE } from '../../config';
import MButton from '../shared/MButton';
import Logo from '../../layout/Logo';

/** Label + outlined text field (Vuetify v-label + v-text-field variant="outlined"). */
export function LabeledField({ label, type = 'text', name }: { label: string; type?: string; name?: string }) {
  return (
    <Box sx={{ mb: '27px' }}>
      <Typography component="label" sx={{ display: 'block', fontSize: 14, fontWeight: 500, color: MM.textPrimary, mb: '4px' }}>
        {label}
      </Typography>
      <InputBase
        fullWidth
        type={type}
        name={name ?? label.toLowerCase()}
        sx={{
          height: 48,
          px: '16px',
          fontSize: 16,
          borderRadius: '8px',
          border: `1px solid ${MM.borderColor}`,
          backgroundColor: '#fff',
          '&:hover': { borderColor: MM.textPrimary },
          '&.Mui-focused': { borderColor: MM.primary, boxShadow: `0 0 0 1px ${MM.primary}` },
        }}
      />
    </Box>
  );
}

/** Shared card frame: logo, children, footer line. */
function AuthCard({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  return (
    <Card sx={{ width: '100%', maxWidth: 450, mx: 'auto', borderRadius: '24px', px: { sm: '4px' }, boxShadow: '0px 1px 4px 0px rgba(133,146,173,.2)' }}>
      <Box sx={{ p: { xs: '16px', sm: '32px' } }}>
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: '20px' }}>
          <Logo />
        </Box>
        {children}
        <Box sx={{ mt: '23px', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: 16, fontWeight: 500, color: MM.textPrimary, flexWrap: 'wrap' }}>
          {footer}
        </Box>
      </Box>
    </Card>
  );
}

/** Blue medium-weight link ("Forgot Password ?", "Create an account"). */
const linkSx = { color: MM.primary, textDecoration: 'none', fontSize: 14, fontWeight: 500, '&:hover': { textDecoration: 'underline' } } as const;

export function LoginCard({ onSubmit }: { onSubmit?: (e: FormEvent) => void }) {
  const navigate = useNavigate();
  const [remember, setRemember] = useState(false);
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (onSubmit) onSubmit(e);
    else navigate(`${MM_BASE}/dashboard`);
  };
  return (
    <AuthCard
      footer={
        <>
          New to Materialm ?
          <Box component={Link} to={`${MM_BASE}/auth/register`} sx={{ ...linkSx, pl: '8px' }}>
            Create an account
          </Box>
        </>
      }
    >
      <form onSubmit={submit}>
        <LabeledField label="Username" />
        <LabeledField label="Password" type="password" />
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', mb: '16px' }}>
          <FormControlLabel
            control={<Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} sx={{ color: 'rgba(0,0,0,.6)', '&.Mui-checked': { color: MM.primary } }} />}
            label="Remeber this Device"
            slotProps={{ typography: { sx: { fontSize: 16, color: MM.textPrimary } } }}
          />
          <Box component={Link} to="#" sx={{ ...linkSx, ml: { sm: 'auto' } }}>
            Forgot Password ?
          </Box>
        </Box>
        <MButton type="submit" variant="flat" color="primary" size="large" rounded="pill" block>
          Sign In
        </MButton>
      </form>
    </AuthCard>
  );
}

export function RegisterCard({ onSubmit }: { onSubmit?: (e: FormEvent) => void }) {
  const navigate = useNavigate();
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (onSubmit) onSubmit(e);
    else navigate(`${MM_BASE}/dashboard`);
  };
  return (
    <AuthCard
      footer={
        <>
          Already have an Account?
          <Box component={Link} to={`${MM_BASE}/auth/login`} sx={{ ...linkSx, pl: '8px' }}>
            Sign In
          </Box>
        </>
      }
    >
      <form onSubmit={submit}>
        <LabeledField label="Name" />
        <LabeledField label="Email Address" type="email" />
        <LabeledField label="Password" type="password" />
        <MButton type="submit" variant="flat" color="primary" size="large" rounded="pill" block>
          Sign up
        </MButton>
      </form>
    </AuthCard>
  );
}
