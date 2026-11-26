/**
 * BannersPage — banner and empty-state card showcase.
 * ----------------------------------------------------------------------------
 * Reference: 052 (top), 053 (scrolled error/cart/friend state)
 * [measured] main content is a 2/1 split: wide transaction banner at left,
 * narrow notification/friend rail at right; lower cards are 2 equal columns.
 * Customise: image slots and copy are local to this page; replace via images.ts.
 */
import { useState } from 'react';
import { Box, Button, Stack, Typography } from '@mui/material';
import { IconCode } from '@/icons';
import { Breadcrumb, PageContainer } from '@/components/shared';
import ImageSlot from '@/components/shared/ImageSlot';
import { WidgetCard } from '../components/WidgetPrimitives';

const BannerFrame = ({ title, children }: { title: string; children: React.ReactNode }) => <WidgetCard><Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2.5, py: 1.75 }}><Typography variant="h6" sx={{ fontSize: '1rem' }}>{title}</Typography><IconCode size={16} /></Stack><Box sx={{ borderTop: 1, borderColor: 'divider' }}>{children}</Box></WidgetCard>;

const TransactionBanner = () => <BannerFrame title="Transction"><Box sx={{ m: 2.5, height: 180, borderRadius: 3, bgcolor: 'grey.100', position: 'relative', overflow: 'hidden', px: 6, py: 3.5 }}><Box sx={{ maxWidth: 330, position: 'relative', zIndex: 1 }}><Typography variant="h6" sx={{ fontSize: '1rem' }}>Track your every Transaction<br />Easily</Typography><Typography variant="body2" sx={{ mt: 2 }}>Track and record your every income and<br />expence easily to control your balance</Typography><Button size="small" sx={{ mt: 1.5, bgcolor: 'secondary.main', color: 'secondary.contrastText', borderRadius: 5 }}>Download</Button></Box><ImageSlot id="widgets.banners.transaction" width={210} height={190} shape="rect" compact sx={{ position: 'absolute', right: 30, bottom: -10, background: 'transparent', border: 0 }} /></Box></BannerFrame>;

const NotificationCard = () => <BannerFrame title="Notification"><Stack alignItems="center" sx={{ px: 3, py: 6, minHeight: 340 }}><Typography variant="caption">LEVEL UP</Typography><ImageSlot id="widgets.banners.notification" width={145} height={145} shape="rect" compact sx={{ my: 1, background: 'transparent', border: 0 }} /><Typography fontWeight={600}>You reach all Notifications</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Congratulations,<br />Tap to continue next task.</Typography><Button variant="contained" size="small" sx={{ mt: 2, borderRadius: 5 }} onClick={() => undefined}>Yes, Got it!</Button></Stack></BannerFrame>;

const ErrorCard = () => <BannerFrame title="Error"><Stack alignItems="center" sx={{ px: 3, py: 6, minHeight: 400, textAlign: 'center' }}><ImageSlot id="widgets.banners.error" width={190} height={150} shape="rect" compact sx={{ background: 'transparent', border: 0 }} /><Typography variant="h6" sx={{ fontSize: '1rem', mt: 3 }}>Oops something went<br />wrong!</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Trying again to bypasses these<br />temporary error.</Typography><Button color="error" variant="contained" sx={{ mt: 2, borderRadius: 5 }}>Retry</Button></Stack></BannerFrame>;

const EmptyCartCard = () => <BannerFrame title="Empty Cart"><Stack alignItems="center" sx={{ px: 3, py: 6, minHeight: 400, textAlign: 'center' }}><ImageSlot id="widgets.banners.emptyCart" width={200} height={160} shape="rect" compact sx={{ background: 'transparent', border: 0 }} /><Typography variant="h6" sx={{ fontSize: '1rem', mt: 2 }}>Oop, Your cart is empty!</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Get back to shopping and get<br />rewards from it.</Typography><Button variant="contained" sx={{ mt: 2, borderRadius: 5 }}>Go for shopping!</Button></Stack></BannerFrame>;

const FriendCard = () => { const [accepted, setAccepted] = useState(false); return <BannerFrame title="Friend Card"><Stack alignItems="center" sx={{ px: 3, py: 5, minHeight: 360, textAlign: 'center' }}><Typography fontWeight={600}>Mutual Friend Revealed</Typography><Box sx={{ position: 'relative', mt: 2 }}><ImageSlot id="widgets.banners.friend" width={112} height={112} shape="circle" compact /><Box sx={{ position: 'absolute', top: 0, right: -2, width: 18, height: 18, bgcolor: 'error.main', color: 'error.contrastText', borderRadius: '50%', fontSize: 11, display: 'grid', placeItems: 'center' }}>1</Box></Box><Typography variant="h6" sx={{ fontSize: '1rem', mt: 2 }}>Tommorie Henderson</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Accept the request and<br />type a message</Typography><Stack direction="row" spacing={1.5} sx={{ mt: 2 }}><Button variant="contained" onClick={() => setAccepted(true)}>{accepted ? 'Accepted' : 'Accept'}</Button><Button variant="outlined" color="error">Remove</Button></Stack></Stack></BannerFrame>; };

export default function BannersPage() {
  return <PageContainer title="Banner" description="Spike Admin widgets banners"><Breadcrumb title="Banner" items={[{ to: '/', title: 'Home' }, { title: 'Banner' }]} /><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, gap: 2.5, alignItems: 'start' }}><Box sx={{ display: 'grid', gap: 2.5 }}><TransactionBanner /><Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2.5 }}><ErrorCard /><EmptyCartCard /></Box></Box><Box sx={{ display: 'grid', gap: 2.5 }}><NotificationCard /><FriendCard /></Box></Box></PageContainer>;
}
