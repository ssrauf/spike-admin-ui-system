/**
 * CardsPage — the dense Widgets / Cards showcase.
 * ----------------------------------------------------------------------------
 * Reference: 048, 049 (top and product/music/profile scroll), 050–051 (cards scroll)
 * [measured] content uses a 3-column top grid, 4-column product/friend grids,
 * 24px gaps, and cards with 24px padding; the reference viewport is 1823×941.
 * Customise: card copy and values live in data/widgets.ts; image ids live in images.ts.
 */
import { useState } from 'react';
import { Box, Button, Chip, Slider, Stack, Switch, Typography } from '@mui/material';
import { IconCash, IconDeviceDesktop, IconDownload, IconGift, IconMapPin, IconMessage, IconPhone, IconVolume, IconDatabase } from '@/icons';
import { Breadcrumb, PageContainer } from '@/components/shared';
import ImageSlot from '@/components/shared/ImageSlot';
import { activities, articleCards, friends, musicCards, products } from '../data/widgets';
import { ArticleMeta, DividerLine, ImageThumb, WidgetCard } from '../components/WidgetPrimitives';

const kpis = [
  { value: '2358', change: '+23%', label: 'Sales', icon: IconCash, accent: 'warning.main' },
  { value: '356', change: '+8%', label: 'Refunds', icon: IconDownload, accent: 'error.main' },
  { value: '235.8', change: '-3%', label: 'Earnings', icon: IconCash, accent: 'info.main' },
] as const;

const KpiCard = ({ item }: { item: (typeof kpis)[number] }) => {
  const Icon = item.icon;
  return <WidgetCard sx={{ position: 'relative', minHeight: 138, p: 2.5, bgcolor: 'primary.main', color: 'primary.contrastText' }}>
    <Box sx={{ position: 'absolute', top: -34, right: -24, width: 82, height: 82, borderRadius: '28px 0 28px 28px', bgcolor: item.accent, opacity: 0.9 }} />
    <Box sx={{ position: 'relative', zIndex: 1 }}><Icon size={22} stroke={1.8} /><Stack direction="row" alignItems="baseline" spacing={0.75} sx={{ mt: 2 }}><Typography variant="h5" sx={{ fontSize: '1.2rem', color: 'inherit' }}>{item.value}</Typography><Typography variant="caption" sx={{ color: 'inherit' }}>{item.change}</Typography></Stack><Typography variant="body2" sx={{ color: 'inherit', opacity: 0.85 }}>{item.label}</Typography></Box>
  </WidgetCard>;
};

const ArticleCard = ({ item, index }: { item: (typeof articleCards)[number]; index: number }) => (
  <WidgetCard>
    <ImageThumb id={item.image} height={190} sx={{ bgcolor: index === 0 ? 'background.dark' : index === 1 ? 'background.paper' : 'info.light' }} />
    <Box sx={{ px: 2.5, pb: 2.5, pt: 0 }}>
      <Stack direction="row" alignItems="center" sx={{ mt: -1.8, position: 'relative' }}>
        <ImageSlot id={`widgets.cards.avatar.${index === 0 ? 'andrew' : index === 1 ? 'leo' : 'charles'}`} width={36} height={36} shape="circle" compact sx={{ border: 3, borderColor: 'background.paper' }} />
      </Stack>
      <Chip label={item.tag} size="small" sx={{ mt: 1.2, bgcolor: 'action.hover' }} />
      <Typography variant="h6" sx={{ mt: 1.6, fontSize: '1rem', lineHeight: 1.35, minHeight: 44 }}>{item.title}</Typography>
      <ArticleMeta views={item.views} comments={item.comments} date={item.date} />
    </Box>
  </WidgetCard>
);

const ProductCard = ({ item }: { item: (typeof products)[number] }) => (
  <WidgetCard>
    <Box sx={{ position: 'relative' }}>
      <ImageThumb id={item.image} height={216} sx={{ background: 'action.hover' }} />
      <Box sx={{ position: 'absolute', right: 10, bottom: -14, width: 34, height: 34, borderRadius: '50%', bgcolor: 'primary.main', color: 'primary.contrastText', display: 'grid', placeItems: 'center' }}><IconGift size={16} /></Box>
    </Box>
    <Box sx={{ px: 2.5, py: 2 }}>
      <Typography fontWeight={600}>{item.name}</Typography>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 0.75 }}>
        <Typography variant="body2" fontWeight={600}>{item.price}</Typography><Typography variant="body2" color="text.secondary" sx={{ textDecoration: 'line-through' }}>{item.oldPrice}</Typography>
        <Box sx={{ ml: 'auto', color: 'warning.main', letterSpacing: -1 }}>{'★'.repeat(item.stars)}<Box component="span" sx={{ color: 'text.disabled' }}>{'☆'.repeat(5 - item.stars)}</Box></Box>
      </Stack>
    </Box>
  </WidgetCard>
);

const MusicCard = ({ item }: { item: (typeof musicCards)[number] }) => (
  <WidgetCard sx={{ minHeight: 146 }}>
    <Stack direction="row" sx={{ height: 146 }}>
      <Box sx={{ flex: '0 0 48%', p: 2.5, display: 'flex', flexDirection: 'column' }}>
        <Typography fontWeight={600}>{item.title}</Typography><Typography variant="body2" color="text.secondary">{item.artist}</Typography>
        <Stack direction="row" spacing={2.2} sx={{ mt: 'auto' }}><Typography color="text.secondary">|◀</Typography><Typography color="error.main">▷</Typography><Typography color="text.secondary">▶|</Typography></Stack>
      </Box>
      <ImageThumb id={item.image} height={146} sx={{ flex: 1, width: '52%', borderRadius: 0, background: 'action.hover' }} />
    </Stack>
  </WidgetCard>
);

const FriendRow = ({ item }: { item: (typeof friends)[number] }) => (
  <WidgetCard sx={{ px: 2.5, py: 2 }}><Stack direction="row" alignItems="center" spacing={1.25}><ImageSlot id={item.image} width={38} height={38} shape="circle" compact /><Box sx={{ flex: 1, minWidth: 0 }}><Typography fontWeight={600} noWrap>{item.name}</Typography><Stack direction="row" spacing={0.5} alignItems="center"><IconMapPin size={14} /><Typography variant="body2" color="text.secondary" noWrap>{item.place}</Typography></Stack></Box><Button size="small" variant="contained" sx={{ borderRadius: 6, minWidth: 76 }}>Follow</Button></Stack></WidgetCard>
);

const ProfileCard = ({ item }: { item: (typeof friends)[number] }) => (
  <WidgetCard sx={{ p: 2.5 }}><ImageSlot id={item.image} width={64} height={64} shape="circle" compact /><Typography variant="h6" sx={{ mt: 1.5, fontSize: '1rem' }}>{item.name}</Typography><Stack direction="row" spacing={0.5} sx={{ mt: 0.5, mb: 2 }}>{[1, 2, 3].map((n) => <ImageSlot key={n} id={`widgets.cards.avatar.${n === 1 ? 'andrew' : n === 2 ? 'leo' : 'charles'}`} width={24} height={24} shape="circle" compact />)}<Typography variant="body2" sx={{ ml: 0.5, alignSelf: 'center' }}>3 mutual friends</Typography></Stack><Button fullWidth sx={{ bgcolor: 'primary.light', color: 'primary.main', mb: 1 }}>Add Friend</Button><Button fullWidth sx={{ bgcolor: 'action.hover', color: 'text.secondary' }}>Remove</Button></WidgetCard>
);

const SettingsCard = () => {
  const [value, setValue] = useState(45);
  const [chat, setChat] = useState(false);
  return <WidgetCard sx={{ p: 2.5 }}><Typography variant="h6" sx={{ fontSize: '1rem' }}>Settings</Typography><Stack direction="row" spacing={1.5} alignItems="center" sx={{ mt: 2 }}><Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'primary.main', color: 'primary.contrastText', display: 'grid', placeItems: 'center' }}><IconVolume size={20} /></Box><Box sx={{ flex: 1 }}><Stack direction="row" justifyContent="space-between"><Typography fontWeight={600}>Sound</Typography><Typography variant="body2">{value}%</Typography></Stack><Slider value={value} onChange={(_, v) => setValue(v as number)} size="small" sx={{ py: 0.5 }} /></Box></Stack><DividerLine /><Stack direction="row" spacing={1.5} alignItems="center"><Box sx={{ width: 40, height: 40, borderRadius: 2, bgcolor: 'secondary.light', color: 'secondary.main', display: 'grid', placeItems: 'center' }}><IconMessage size={20} /></Box><Box sx={{ flex: 1 }}><Typography fontWeight={600}>Chat</Typography><Typography variant="body2" color="text.secondary">Turn on chat during call</Typography></Box><Switch checked={chat} onChange={(e) => setChat(e.target.checked)} size="small" /></Stack><DividerLine /><Stack direction="row" justifyContent="flex-end" spacing={1.5}><Button variant="outlined" color="error">Cancel</Button><Button variant="contained">Save</Button></Stack></WidgetCard>;
};

const GiftCard = ({ name, image }: { name: string; image: string }) => <WidgetCard sx={{ p: 2.5 }}><Stack direction="row" justifyContent="space-between"><Typography fontWeight={600}>{name}</Typography><IconGift size={18} color="currentColor" /></Stack><ImageThumb id={image} height={128} sx={{ mt: 1.5, borderRadius: 3, background: 'warning.light' }} /><Button fullWidth variant="contained" sx={{ mt: 1.5 }}>Gift to Friend ($50.00)</Button></WidgetCard>;

const ActivityCard = () => <WidgetCard sx={{ p: 2.5, gridRow: 'span 2' }}><Typography variant="h6" sx={{ fontSize: '1rem' }}>Upcoming Activity</Typography><Typography variant="body2" color="text.secondary">In New year</Typography><Stack spacing={1.5} sx={{ mt: 3 }}>{activities.map((a) => <Stack key={a.title} direction="row" alignItems="center" spacing={1.25}><Box sx={{ width: 38, height: 38, borderRadius: '50%', bgcolor: a.icon === 'map' ? 'info.light' : a.icon === 'phone' ? 'warning.light' : 'action.hover', color: a.icon === 'map' ? 'info.main' : a.icon === 'phone' ? 'warning.main' : 'text.secondary', display: 'grid', placeItems: 'center' }}>{a.icon === 'map' ? <IconMapPin size={18} /> : a.icon === 'database' ? <IconDatabase size={18} /> : a.icon === 'phone' ? <IconPhone size={18} /> : <IconDeviceDesktop size={18} />}</Box><Box sx={{ flex: 1 }}><Typography fontWeight={600}>{a.title}</Typography><Typography variant="body2" color="text.secondary">{a.subtitle}</Typography></Box><Typography variant="body2">{a.time}</Typography></Stack>)}</Stack></WidgetCard>;

const FeatureCard = () => <WidgetCard><ImageThumb id="widgets.cards.feature.gift" height={140} sx={{ background: 'error.light' }} /><Box sx={{ p: 2.5 }}><Typography fontWeight={600}>Figma Tips and Tricks with Stephan</Typography><Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Checkout latest events going to happen in USA.</Typography><Stack direction="row" spacing={0.5} sx={{ mt: 2 }}>{['andrew', 'leo', 'charles'].map((a) => <ImageSlot key={a} id={`widgets.cards.avatar.${a}`} width={26} height={26} shape="circle" compact />)}<Typography variant="body2" sx={{ alignSelf: 'center', ml: 0.5 }}>18+</Typography></Stack></Box></WidgetCard>;

export default function CardsPage() {
  return <PageContainer title="Cards" description="Spike Admin widgets cards"><Breadcrumb title="Cards" items={[{ to: '/', title: 'Home' }, { title: 'Cards' }]} /><Box sx={{ display: 'grid', gap: 2.5 }}>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>{kpis.map((item) => <KpiCard key={item.label} item={item} />)}</Box>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>{articleCards.map((item, i) => <ArticleCard key={item.title} item={item} index={i} />)}</Box>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' }, gap: 2.5 }}>{products.map((item) => <ProductCard key={item.name} item={item} />)}</Box>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>{musicCards.map((item) => <MusicCard key={item.title} item={item} />)}</Box>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5 }}>{friends.slice(0, 3).map((item) => <FriendRow key={item.name} item={item} />)}</Box>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' }, gap: 2.5 }}>{friends.map((item) => <ProfileCard key={item.name} item={item} />)}</Box>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: 2.5, alignItems: 'start' }}><SettingsCard /><GiftCard name="Andrew Grant" image="widgets.cards.gift.yellow" /><GiftCard name="Leo Pratt" image="widgets.cards.gift.psalms" /><ActivityCard /><FeatureCard /><WidgetCard sx={{ p: 2.5, bgcolor: 'info.light' }}><Typography color="info.main" fontSize={26}>◉</Typography><Typography sx={{ mt: 3 }} fontWeight={600}>New Goals</Typography><Stack direction="row" justifyContent="space-between"><Typography variant="body2" color="info.main">Progress</Typography><Typography variant="body2" color="info.main">83%</Typography></Stack><Slider value={83} sx={{ py: 0 }} /></WidgetCard><WidgetCard sx={{ p: 2.5 }}><Stack direction="row" justifyContent="space-between"><ImageSlot id="widgets.cards.avatar.adam" width={44} height={44} shape="circle" compact /><Typography variant="caption" color="warning.main">#1 in DevOps</Typography></Stack><Typography sx={{ mt: 2 }} fontWeight={600}>Adam Johnson</Typography><Typography variant="body2" color="text.secondary">Top Developer</Typography></WidgetCard></Box>
  </Box></PageContainer>;
}
