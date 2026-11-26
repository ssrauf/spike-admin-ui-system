/**
 * DashboardPage — Dashboard 1 and its lower Latest reviews section.
 * ----------------------------------------------------------------------------
 * Reference: 001–009, 157 (light, dark, mini sidebar and scrolled states).
 * [measured] dashboard content uses a 3-column 220/1fr/220 grid, 20px gaps,
 * cards with 30px content padding, and a 20px section gap. The lower table and
 * reviews are intentionally part of the same long page so the scrolled captures
 * match the reference. Customise: data lives in data/dashboardData.ts; hero,
 * map and product artwork are declared in images.ts and rendered with slots.
 */
import { useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Checkbox,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  LinearProgress,
  MenuItem,
  Pagination,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconDotsVertical,
  IconFilter,
  IconSearch,
  IconShoppingCart,
  IconTruckDelivery,
} from '@/icons';
import { DashboardCard, PageContainer } from '@/components/shared';
import ImageSlot from '@/components/shared/ImageSlot';
import OrdersChart from '../components/OrdersChart';
import { productRows, reviewRows, usaStates, type ProductRow } from '../data/dashboardData';

const CARD_GAP = 20; // [measured] 001–005
const statusColor = (status: ProductRow['status']) => (status === 'Confirmed' ? 'success' : status === 'Pending' ? 'warning' : 'error');

const cardSx = { overflow: 'hidden' } as const;

const MetricHeader = ({ title, subtitle, value, trend, trendColor = 'success' }: { title: string; subtitle: string; value: string; trend: string; trendColor?: 'success' | 'warning' }) => (
  <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
    <Box>
      <Typography variant="h6" sx={{ fontSize: '1rem', lineHeight: 1.25 }}>{title}</Typography>
      <Typography variant="body2" color="text.secondary">{subtitle}</Typography>
    </Box>
    <Box sx={{ textAlign: 'right' }}>
      <Typography sx={{ fontSize: '1rem', fontWeight: 600, lineHeight: 1.25 }}>{value}</Typography>
      <Chip size="small" label={trend} color={trendColor} sx={{ mt: 0.5, height: 20, fontSize: 10, bgcolor: `${trendColor}.light`, color: `${trendColor}.main` }} />
    </Box>
  </Stack>
);

const PaymentCard = () => {
  const theme = useTheme();
  return (
    <DashboardCard sx={cardSx} contentSx={{ p: 3, '&:last-child': { pb: 3 } }}>
      <MetricHeader title="Payments" subtitle="Last 7 days" value="12,389" trend="-3.08%" trendColor="warning" />
      <Stack direction="row" alignItems="flex-end" justifyContent="space-between" sx={{ height: 118, px: 1, pt: 3, pb: 1 }}>
        {[36, 49, 42, 45, 55, 48, 40].map((height, index) => (
          <Stack key={index} alignItems="center" spacing={0.75} sx={{ height: '100%', justifyContent: 'flex-end' }}>
            <Box sx={{ width: 7, height, bgcolor: 'grey.100', borderRadius: 2, position: 'relative' }}>
              <Box sx={{ position: 'absolute', bottom: 0, width: '100%', height: Math.round(height * 0.45), bgcolor: theme.palette.primary.main, borderRadius: 2 }} />
            </Box>
            <Typography variant="caption" color="text.secondary" sx={{ fontSize: 10 }}>{['M', 'T', 'W', 'T', 'F', 'S', 'S'][index]}</Typography>
          </Stack>
        ))}
      </Stack>
      <Stack spacing={1} sx={{ mt: 1 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center"><Stack direction="row" spacing={1} alignItems="center"><Box sx={{ width: 10, height: 10, border: 1.5, borderColor: 'primary.main', borderRadius: '50%' }} /><Typography variant="body2">Paypal</Typography></Stack><Typography variant="body2">52%</Typography></Stack>
        <Stack direction="row" justifyContent="space-between" alignItems="center"><Stack direction="row" spacing={1} alignItems="center"><Box sx={{ width: 10, height: 10, border: 1.5, borderColor: 'grey.200', borderRadius: '50%' }} /><Typography variant="body2">Credit Card</Typography></Stack><Typography variant="body2">48%</Typography></Stack>
      </Stack>
    </DashboardCard>
  );
};

const ProductsMetricCard = () => (
  <DashboardCard sx={cardSx} contentSx={{ p: 3, '&:last-child': { pb: 3 } }}>
    <MetricHeader title="Products" subtitle="Last 7 days" value="432" trend="+26.5%" />
    <Box sx={(theme) => ({ width: 106, height: 106, mx: 'auto', mt: 4, mb: 2, borderRadius: '50%', background: `conic-gradient(${theme.palette.primary.main} 0deg 250deg, ${theme.palette.info.main} 250deg 286deg, ${theme.palette.error.main} 286deg 325deg, ${theme.palette.warning.main} 325deg 360deg)`, display: 'grid', placeItems: 'center', '&::after': { content: '""', width: 88, height: 88, borderRadius: '50%', bgcolor: 'background.paper' } })} />
    <Typography variant="body2" align="center">$18k Profit more than month</Typography>
  </DashboardCard>
);

const WelcomeCard = () => (
  <DashboardCard sx={cardSx} contentSx={{ p: 3, '&:last-child': { pb: 0 } }}>
    <Typography variant="h6" sx={{ fontSize: '1rem', lineHeight: 1.25 }}>Congratulations Mike</Typography>
    <Typography variant="body2" color="text.secondary">You have done 38% more sales</Typography>
    <Box sx={{ minHeight: 172, display: 'flex', alignItems: 'center', position: 'relative' }}>
      <Stack spacing={1.75} sx={{ zIndex: 1 }}>
        <OrderStat icon={<IconShoppingCart size={19} />} value="64 new orders" label="Processing" tone="success" />
        <OrderStat icon={<IconShoppingCart size={19} />} value="4 orders" label="On hold" tone="warning" />
        <OrderStat icon={<IconTruckDelivery size={19} />} value="12 orders" label="Delivered" tone="info" />
      </Stack>
      <ImageSlot id="dashboards.welcome.illustration" width="260px" height="170px" compact sx={{ position: 'absolute', right: -24, bottom: 0, opacity: 0.92 }} />
    </Box>
  </DashboardCard>
);

const OrderStat = ({ icon, value, label, tone }: { icon: React.ReactNode; value: string; label: string; tone: 'success' | 'warning' | 'info' }) => (
  <Stack direction="row" spacing={1.25} alignItems="center">
    <Box sx={{ width: 38, height: 38, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: `${tone}.light`, color: `${tone}.main` }}>{icon}</Box>
    <Box><Typography variant="body2" sx={{ fontWeight: 600 }}>{value}</Typography><Typography variant="body2" color="text.secondary">{label}</Typography></Box>
  </Stack>
);

const OrdersCard = () => (
  <DashboardCard sx={cardSx} contentSx={{ p: 3, '&:last-child': { pb: 2 } }}>
    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
      <Box><Typography variant="h6" sx={{ fontSize: '1rem', lineHeight: 1.25 }}>Total Orders</Typography><Typography variant="body2" color="text.secondary">Weekly order updates</Typography></Box>
      <Select size="small" defaultValue="March 2025" IconComponent={IconChevronDown} sx={{ minWidth: 120, borderRadius: 5, '& .MuiSelect-select': { py: 0.7, px: 1.5, fontSize: 12 } }}><MenuItem value="March 2025">March 2025</MenuItem><MenuItem value="April 2025">April 2025</MenuItem></Select>
    </Stack>
    <Box sx={{ mt: 1 }}><OrdersChart /></Box>
  </DashboardCard>
);

const LatestDealCard = () => (
  <DashboardCard sx={cardSx} contentSx={{ p: 3, '&:last-child': { pb: 3 } }}>
    <MetricHeader title="Latest Deal" subtitle="Last 7 days" value="" trend="86.5%" />
    <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 4 }}><Typography sx={{ fontWeight: 600 }}>$98,500</Typography><Typography sx={{ fontWeight: 600 }}>$1,22,900</Typography></Stack>
    <LinearProgress variant="determinate" value={50} sx={{ mt: 1, height: 4, '& .MuiLinearProgress-bar': { bgcolor: 'primary.main' } }} />
    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Coupons used: 18/22</Typography>
    <Typography variant="body2" sx={{ mt: 5, fontWeight: 600 }}>Recent Purchasers</Typography>
    <Stack direction="row" sx={{ mt: 1 }}>
      {['dashboards.avatar.arlene', 'dashboards.avatar.jerome', 'dashboards.avatar.jacob', 'dashboards.avatar.annette'].map((slot, index) => <ImageSlot key={index} id={slot} width={30} height={30} shape="circle" compact sx={{ ml: index ? -0.6 : 0, border: 2, borderColor: 'background.paper' }} />)}
      <Box sx={{ width: 30, height: 30, ml: -0.6, borderRadius: '50%', bgcolor: 'grey.200', color: 'text.secondary', display: 'grid', placeItems: 'center', border: 2, borderColor: 'background.paper', fontSize: 11 }}>+8</Box>
    </Stack>
  </DashboardCard>
);

const CustomersCard = () => (
  <DashboardCard sx={cardSx} contentSx={{ p: 3, '&:last-child': { pb: 3 } }}>
    <MetricHeader title="Customers" subtitle="Last 7 days" value="6,380" trend="+26.5%" />
    <Box sx={{ mt: 3, height: 130, position: 'relative' }}>
      <svg width="100%" height="100%" viewBox="0 0 220 130" preserveAspectRatio="none" aria-label="Customers line chart"><path d="M0 86 C18 54 30 10 50 22 C70 35 77 100 100 92 C126 84 133 53 153 69 C177 88 180 116 201 104 C210 99 214 93 220 87" fill="none" stroke="currentColor" strokeWidth="2.2" color="var(--mui-palette-primary-main)" /></svg>
    </Box>
    <Stack spacing={1} sx={{ mt: 1 }}><Stack direction="row" justifyContent="space-between"><Typography variant="body2">April 07 - April 14</Typography><Typography variant="body2">6,380</Typography></Stack><Stack direction="row" justifyContent="space-between"><Typography variant="body2">Last Week</Typography><Typography variant="body2">4,298</Typography></Stack></Stack>
  </DashboardCard>
);

const VisitFromUsa = () => (
  <DashboardCard sx={cardSx} contentSx={{ p: 3, '&:last-child': { pb: 3 } }}>
    <Typography variant="h6" sx={{ fontSize: '1rem', lineHeight: 1.25 }}>Visit From USA</Typography><Typography variant="body2" color="text.secondary">Top locations</Typography>
    <Box sx={{ display: 'flex', justifyContent: 'center', my: 2 }}><ImageSlot id="dashboards.map.usa" width="270px" height="175px" compact /></Box>
    <Stack spacing={1.25}>{usaStates.map((item) => <Stack key={item.name} direction="row" spacing={1} alignItems="center"><Typography variant="body2" sx={{ width: 20, fontWeight: 600 }}>{item.name}</Typography><LinearProgress variant="determinate" value={item.percent} color={item.color} sx={{ flex: 1, height: 4 }} /><Typography variant="body2" sx={{ width: 28, textAlign: 'right' }}>{item.percent}%</Typography></Stack>)}</Stack>
  </DashboardCard>
);

const statusLabel = (status: ProductRow['status']) => <Chip size="small" label={status} color={statusColor(status)} sx={{ bgcolor: `${statusColor(status)}.light`, color: `${statusColor(status)}.main`, height: 20, fontSize: 10 }} />;

const ProductsTable = () => (
  <DashboardCard sx={cardSx} contentSx={{ p: 0, '&:last-child': { pb: 0 } }}>
    <Box sx={{ px: 3, pt: 2.5, pb: 1.5 }}><Box sx={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 24px', gap: 2, alignItems: 'center' }}><Typography variant="body2" sx={{ fontWeight: 600 }}>Products</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>Payment</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>Status</Typography><Box /></Box></Box>
    <Divider />
    {productRows.map((product) => <Box key={product.id} sx={{ px: 3, py: 1.5, display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 24px', gap: 2, alignItems: 'center', borderBottom: 1, borderColor: 'divider' }}>
      <Stack direction="row" spacing={1.5} alignItems="center" minWidth={0}><ImageSlot id={product.imageSlot} width={48} height={36} compact /><Typography variant="body2" sx={{ lineHeight: 1.25, fontWeight: 500 }}>{product.name}</Typography></Stack>
      <Box><Typography variant="body2">{product.payment}</Typography><Typography variant="caption" color="text.secondary">{product.paymentLabel}</Typography><LinearProgress variant="determinate" value={product.paymentPercent} color={product.status === 'Cancelled' ? 'error' : product.status === 'Pending' ? 'warning' : 'primary'} sx={{ mt: 0.5, height: 3 }} /></Box>
      <Box>{statusLabel(product.status)}</Box><IconButton size="small" aria-label={`More actions for ${product.name}`}><IconDotsVertical size={18} /></IconButton>
    </Box>)}
  </DashboardCard>
);

const ReviewsCard = () => {
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const filtered = useMemo(() => reviewRows.filter((row) => `${row.product} ${row.customer}`.toLowerCase().includes(query.toLowerCase())), [query]);
  const allSelected = filtered.length > 0 && filtered.every((row) => selected.includes(row.id));
  const toggleAll = () => setSelected(allSelected ? selected.filter((id) => !filtered.some((row) => row.id === id)) : Array.from(new Set([...selected, ...filtered.map((row) => row.id)])));
  return <Card sx={{ ...cardSx, mt: CARD_GAP }}><CardContent sx={{ p: 3, '&:last-child': { pb: 2 } }}>
    <Stack direction="row" justifyContent="space-between" alignItems="flex-start" spacing={2}><Box><Typography variant="h6" sx={{ fontSize: '1rem' }}>Latest reviews</Typography><Typography variant="body2" color="text.secondary">Reviewd received across all channels</Typography></Box><Stack direction="row" spacing={1}><TextField size="small" placeholder="Search Product" value={query} onChange={(event) => { setQuery(event.target.value); setPage(1); }} InputProps={{ startAdornment: <InputAdornment position="start"><IconSearch size={17} /></InputAdornment> }} sx={{ width: 175, '& .MuiOutlinedInput-root': { borderRadius: 5, py: 0, '& input': { fontSize: 12, py: 0.9 } } }} /><IconButton size="small" aria-label="Filter reviews"><IconFilter size={20} /></IconButton></Stack></Stack>
    <Box sx={{ overflowX: 'auto', mt: 3 }}><Box sx={{ minWidth: 820 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: '38px 2.1fr 1.35fr 1.3fr 0.8fr 0.6fr 36px', gap: 1.5, alignItems: 'center', px: 1, py: 1.25, borderBottom: 1, borderColor: 'divider' }}><Checkbox size="small" checked={allSelected} onChange={toggleAll} sx={{ p: 0 }} /><Typography variant="body2" sx={{ fontWeight: 600 }}>Products</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>Customer</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>Reviews</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>Status</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>Date</Typography><Typography variant="body2" sx={{ fontWeight: 600 }}>Action</Typography></Box>
      {filtered.map((row) => <Box key={row.id} sx={{ display: 'grid', gridTemplateColumns: '38px 2.1fr 1.35fr 1.3fr 0.8fr 0.6fr 36px', gap: 1.5, alignItems: 'center', px: 1, py: 1.5, minHeight: 80, borderBottom: 1, borderColor: 'divider' }}>
        <Checkbox size="small" checked={selected.includes(row.id)} onChange={() => setSelected((current) => current.includes(row.id) ? current.filter((id) => id !== row.id) : [...current, row.id])} sx={{ p: 0 }} />
        <Stack direction="row" spacing={1.5} alignItems="center" minWidth={0}><ImageSlot id={row.imageSlot} width={40} height={32} compact /><Typography variant="body2" sx={{ fontWeight: 500, lineHeight: 1.2 }}>{row.product}</Typography></Stack>
        <Stack direction="row" spacing={1.25} alignItems="center" minWidth={0}><ImageSlot id={row.avatarSlot} width={30} height={30} shape="circle" compact /><Box minWidth={0}><Typography variant="body2" sx={{ fontWeight: 500 }}>{row.customer}</Typography><Typography variant="caption" color="text.secondary">{row.email}</Typography></Box></Stack>
        <Box><Typography sx={{ color: 'warning.main', letterSpacing: 1, fontSize: 16, lineHeight: 1 }}>{'★'.repeat(row.stars)}<Box component="span" sx={{ color: 'text.secondary', letterSpacing: 1 }}>{'☆'.repeat(5 - row.stars)}</Box></Typography><Typography variant="caption" sx={{ display: 'block', lineHeight: 1.25 }}>{row.review}</Typography></Box>
        <Chip size="small" label={row.status} color={row.status === 'Confirmed' ? 'success' : 'error'} sx={{ width: 'fit-content', bgcolor: row.status === 'Confirmed' ? 'success.light' : 'error.light', color: row.status === 'Confirmed' ? 'success.main' : 'error.main', height: 20, fontSize: 10 }} />
        <Typography variant="body2">{row.date}</Typography><IconButton size="small" aria-label={`More actions for review by ${row.customer}`}><IconDotsVertical size={18} /></IconButton>
      </Box>)}
    </Box></Box>
    <Stack direction="row" justifyContent="flex-end" alignItems="center" spacing={2} sx={{ mt: 1.5 }}><Typography variant="caption" color="text.secondary">Rows per page:</Typography><Select size="small" defaultValue={5} variant="standard" sx={{ fontSize: 12 }}><MenuItem value={5}>5</MenuItem></Select><Typography variant="caption" color="text.secondary">1–5 of 10</Typography><IconButton size="small" disabled={page === 1} onClick={() => setPage(1)}><IconChevronLeft size={18} /></IconButton><Pagination count={2} page={page} onChange={(_, next) => setPage(next)} hidePrevButton hideNextButton size="small" sx={{ '& .MuiPaginationItem-root': { minWidth: 20, height: 24, display: 'none' } }} /><IconButton size="small" onClick={() => setPage(2)}><IconChevronRight size={18} /></IconButton></Stack>
  </CardContent></Card>;
};

const DashboardPage = () => (
  <PageContainer title="Dashboard" description="Spike Admin Dashboard 1">
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: `${CARD_GAP}px` }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(210px, 0.72fr) minmax(440px, 1.5fr) minmax(210px, 0.72fr)' }, gap: `${CARD_GAP}px`, alignItems: 'stretch' }}>
        <Stack spacing={`${CARD_GAP}px`}><PaymentCard /><ProductsMetricCard /></Stack>
        <Stack spacing={`${CARD_GAP}px`}><WelcomeCard /><OrdersCard /></Stack>
        <Stack spacing={`${CARD_GAP}px`}><LatestDealCard /><CustomersCard /></Stack>
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(260px, 0.85fr) minmax(500px, 1.7fr)' }, gap: `${CARD_GAP}px` }}><VisitFromUsa /><ProductsTable /></Box>
      <ReviewsCard />
    </Box>
  </PageContainer>
);

export default DashboardPage;
