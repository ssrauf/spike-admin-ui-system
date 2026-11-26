/**
 * AccountSettingsPage — profile, notifications, billing, and security panels.
 * -----------------------------------------------------------------------------
 * Reference: 018, 019, 020, 021, 046, 047. [measured] outer settings card
 * uses a 56px tab strip and 30px content padding; account content is a two
 * column top row followed by a full-width personal-details form.
 * Customise: visible values live in data/account.ts; tab-specific panels are
 * kept as local components so the tabs remain cheap and interactive.
 */
import { useState } from 'react';
import {
  Box,
  Button,
  CardContent,
  IconButton,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import {
  IconDeviceLaptop,
  IconDeviceMobile,
  IconDotsVertical,
  IconMail,
  IconPlus,
  IconShieldLock,
  IconUpload,
} from '@/icons';
import { Breadcrumb, PageContainer } from '@/components/shared';
import ImageSlot from '@/components/shared/ImageSlot';
import { CustomSwitch } from '@/components/forms/theme-elements';
import { notificationRows, personalDetails, securityMethods } from '../data/account';
import { FieldLabel, PanelDivider, PanelHeading, SettingsCard, SettingsTabs, TwoColumn, type SettingsTab } from '../components/SettingsParts';

const AccountPanel = () => (
  <CardContent sx={{ p: 3.75, '&:last-child': { pb: 3.75 } }}>
    <TwoColumn>
      <SettingsCard sx={{ p: 3.75, minHeight: 302 }}>
        <PanelHeading title="Change Profile" subtitle="Change your profile picture from here" />
        <Stack alignItems="center" sx={{ mt: 2.5 }}>
          <ImageSlot id="account-pricing-faq.account.profile-avatar" width={98} height={98} shape="circle" compact />
          <Stack direction="row" spacing={1.5} sx={{ mt: 2.5 }}>
            <Button variant="contained" size="small" startIcon={<IconUpload size={16} />}>Upload</Button>
            <Button variant="outlined" size="small" color="error">Reset</Button>
          </Stack>
          <Typography variant="body1" color="text.secondary" sx={{ mt: 2.5, textAlign: 'center' }}>Allowed JPG, GIF or PNG. Max size of 800K</Typography>
        </Stack>
      </SettingsCard>
      <SettingsCard sx={{ p: 3.75, minHeight: 302 }}>
        <PanelHeading title="Change Password" subtitle="To change your password please confirm here" />
        <Stack spacing={2.25} sx={{ mt: 2.5 }}>
          {['Current Password', 'New Password', 'Confirm Password'].map((label, index) => (
            <Box key={label}>
              <FieldLabel>{label}</FieldLabel>
              <TextField fullWidth type="password" defaultValue="password123456" autoFocus={index === 0} />
            </Box>
          ))}
        </Stack>
      </SettingsCard>
    </TwoColumn>
    <SettingsCard sx={{ p: 3.75, mt: 3.75 }}>
      <PanelHeading title="Personal Details" subtitle="To change your personal detail, edit and save from here" />
      <Stack spacing={2.25} sx={{ mt: 2.5 }}>
        <TwoColumn>
          <Box><FieldLabel>Your Name</FieldLabel><TextField fullWidth defaultValue={personalDetails.name} /></Box>
          <Box><FieldLabel>Store Name</FieldLabel><TextField fullWidth defaultValue={personalDetails.store} /></Box>
        </TwoColumn>
        <TwoColumn>
          <Box><FieldLabel>Location</FieldLabel><TextField select fullWidth defaultValue={personalDetails.location}><MenuItem value="India">India</MenuItem></TextField></Box>
          <Box><FieldLabel>Currency</FieldLabel><TextField select fullWidth defaultValue={personalDetails.currency}><MenuItem value="India (INR)">India (INR)</MenuItem></TextField></Box>
        </TwoColumn>
        <TwoColumn>
          <Box><FieldLabel>Email</FieldLabel><TextField fullWidth defaultValue={personalDetails.email} /></Box>
          <Box><FieldLabel>Phone</FieldLabel><TextField fullWidth defaultValue={personalDetails.phone} /></Box>
        </TwoColumn>
        <Box><FieldLabel>Address</FieldLabel><TextField fullWidth defaultValue={personalDetails.address} /></Box>
      </Stack>
    </SettingsCard>
    <Stack direction="row" justifyContent="flex-end" spacing={1.5} sx={{ mt: 2.5 }}>
      <Button variant="contained">Save</Button>
      <Button variant="outlined" color="error">Cancel</Button>
    </Stack>
  </CardContent>
);

const NotificationsPanel = () => {
  const [email, setEmail] = useState('');
  const [settings, setSettings] = useState(notificationRows.map((row) => row.enabled));
  return (
    <CardContent sx={{ p: 3.75, '&:last-child': { pb: 3.75 } }}>
      <SettingsCard sx={{ maxWidth: 660, mx: 'auto', p: 3 }}>
        <PanelHeading variant="h4" title="Notification Preferences" subtitle="Select the notificaitons you would like to receive via email. Please note that you cannot opt out of receiving service messages, such as payment, security or legal notifications." />
        <Box sx={{ mt: 2.3 }}><FieldLabel>Email Address*</FieldLabel><TextField fullWidth value={email} onChange={(event) => setEmail(event.target.value)} /><Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>Required for notifications.</Typography></Box>
        <Stack spacing={2.5} sx={{ mt: 2.75 }}>
          {notificationRows.map((row, index) => (
            <Stack direction="row" alignItems="center" spacing={1.5} key={row.title}>
              <Box sx={{ width: 40, height: 40, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: 'grey.100', color: 'text.secondary' }}><IconMail size={19} stroke={1.7} /></Box>
              <Box sx={{ flex: 1, minWidth: 0 }}><Typography variant="h6" sx={{ fontWeight: 600 }}>{row.title}</Typography><Typography variant="body1" color="text.secondary">{row.body}</Typography></Box>
              <CustomSwitch checked={settings[index]} onChange={() => setSettings((current) => current.map((active, itemIndex) => itemIndex === index ? !active : active))} />
            </Stack>
          ))}
        </Stack>
      </SettingsCard>
      <SettingsCard sx={{ maxWidth: 660, mx: 'auto', p: 3, mt: 3.75 }}>
        <PanelHeading title="Date & Time" subtitle="Time zones and calendar display settings." />
      </SettingsCard>
    </CardContent>
  );
};

const BillsPanel = () => (
  <CardContent sx={{ p: 3.75, '&:last-child': { pb: 3.75 } }}>
    <SettingsCard sx={{ maxWidth: 660, mx: 'auto', p: 3 }}>
      <PanelHeading title="Billing Information" />
      <Stack spacing={2.25} sx={{ mt: 2.5 }}>
        <TwoColumn>
          <Box><FieldLabel>Business Name*</FieldLabel><TextField fullWidth defaultValue="Visitor Analytics" /></Box>
          <Box><FieldLabel>Business Sector*</FieldLabel><TextField fullWidth defaultValue="Arts, Media & Entertainment" /></Box>
        </TwoColumn>
        <TwoColumn>
          <Box><FieldLabel>Business Address*</FieldLabel><TextField fullWidth /></Box>
          <Box><FieldLabel>Country*</FieldLabel><TextField fullWidth defaultValue="Romania" /></Box>
        </TwoColumn>
        <TwoColumn>
          <Box><FieldLabel>First Name*</FieldLabel><TextField fullWidth /></Box>
          <Box><FieldLabel>Last Name*</FieldLabel><TextField fullWidth /></Box>
        </TwoColumn>
      </Stack>
    </SettingsCard>
    <SettingsCard sx={{ maxWidth: 660, mx: 'auto', p: 3, mt: 3.75 }}>
      <Typography variant="h5">Current Plan: <Box component="span" sx={{ color: 'success.main' }}>Executive</Box></Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>Thanks for being a premium member and supporting our development.</Typography>
      <Stack direction="row" alignItems="center" spacing={1.5} sx={{ mt: 2.5 }}>
        <Box sx={{ width: 40, height: 40, display: 'grid', placeItems: 'center', borderRadius: 2, bgcolor: 'grey.100', color: 'text.secondary' }}><IconShieldLock size={19} stroke={1.7} /></Box>
        <Box sx={{ flex: 1 }}><Typography variant="body1" color="text.secondary">Current Plan</Typography><Typography variant="body1" sx={{ fontWeight: 600 }}>750.000 Monthly Visits</Typography></Box>
        <IconButton size="small"><IconPlus size={18} /></IconButton>
      </Stack>
      <Stack direction="row" spacing={1.5} sx={{ mt: 2 }}><Button variant="contained" size="small">Change Plan</Button><Button variant="outlined" size="small" color="error">Reset Plan</Button></Stack>
    </SettingsCard>
    <Typography variant="h5" sx={{ maxWidth: 660, mx: 'auto', mt: 4 }}>Payment Method</Typography>
    <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 660, mx: 'auto', mt: 0.5 }}>On 26 December, 2023</Typography>
  </CardContent>
);

const SecurityPanel = () => (
  <CardContent sx={{ p: 3.75, '&:last-child': { pb: 3.75 } }}>
    <TwoColumn>
      <SettingsCard sx={{ p: 3.75, flex: 1.7 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center"><PanelHeading title="Two-factor Authentication" subtitle="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis sapiente sunt earum officiis laboriosam ut." /><Button variant="contained" size="small">Enable</Button></Stack>
        <PanelDivider />
        {securityMethods.map((method) => <Stack key={method.title} direction="row" alignItems="center" justifyContent="space-between" sx={{ py: 1.35, borderBottom: 1, borderColor: 'divider' }}><Box><Typography variant="body1" sx={{ fontWeight: 600 }}>{method.title}</Typography><Typography variant="body1" color="text.secondary">{method.body}</Typography></Box><Button variant="contained" size="small" sx={{ bgcolor: 'primary.light', color: 'primary.main', '&:hover': { bgcolor: 'primary.light' } }}>Setup</Button></Stack>)}
      </SettingsCard>
      <SettingsCard sx={{ p: 3.75, flex: 0.8 }}>
        <Box sx={{ width: 40, height: 40, display: 'grid', placeItems: 'center', borderRadius: 2, bgcolor: 'info.light', color: 'info.main' }}><IconDeviceLaptop size={20} /></Box>
        <Typography variant="h5" sx={{ mt: 2 }}>Devices</Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mt: 0.5 }}>Lorem ipsum dolor sit amet consectetur adipisicing elit Rem.</Typography>
        <Button variant="contained" size="small" sx={{ mt: 1.5 }}>Sign out from all devices</Button>
        <Stack spacing={1.5} sx={{ mt: 2.5 }}>
          <Stack direction="row" spacing={1.5} alignItems="center"><IconDeviceMobile size={19} /><Box sx={{ flex: 1 }}><Typography variant="body1" sx={{ fontWeight: 600 }}>iPhone 14</Typography><Typography variant="body2" color="text.secondary">London UK, Oct 23 at 1:15 AM</Typography></Box><IconDotsVertical size={17} /></Stack>
          <Stack direction="row" spacing={1.5} alignItems="center"><IconDeviceLaptop size={19} /><Box sx={{ flex: 1 }}><Typography variant="body1" sx={{ fontWeight: 600 }}>Macbook Air</Typography><Typography variant="body2" color="text.secondary">Gujarat India, Oct 24 at 3:15 AM</Typography></Box><IconDotsVertical size={17} /></Stack>
        </Stack>
        <Button fullWidth variant="contained" size="small" sx={{ mt: 2, bgcolor: 'primary.light', color: 'primary.main', '&:hover': { bgcolor: 'primary.light' } }}>Need Help ?</Button>
      </SettingsCard>
    </TwoColumn>
    <Stack direction="row" justifyContent="flex-end" spacing={1.5} sx={{ mt: 2.5 }}><Button variant="contained">Save</Button><Button variant="outlined" color="error">Cancel</Button></Stack>
  </CardContent>
);

const AccountSettingsPage = () => {
  const [tab, setTab] = useState<SettingsTab>('account');
  return (
    <PageContainer title="Account Setting" description="Manage your account settings.">
      <Breadcrumb title="Account Setting" items={[{ to: '/', title: 'Home' }, { title: 'Account Setting' }]} />
      <SettingsCard>
        <SettingsTabs value={tab} onChange={setTab} />
        {tab === 'account' && <AccountPanel />}
        {tab === 'notifications' && <NotificationsPanel />}
        {tab === 'bills' && <BillsPanel />}
        {tab === 'security' && <SecurityPanel />}
      </SettingsCard>
    </PageContainer>
  );
};

export default AccountSettingsPage;
