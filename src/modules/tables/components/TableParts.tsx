/**
 * TableParts — reusable MUI table primitives for screenshots 073–083.
 * ----------------------------------------------------------------------------
 * [measured] content column is ~936px wide at the 1920px reference viewport;
 * card headers use the shared 56px ParentCard header and 24px body padding.
 * Customise row density in `dense` props and table content in data/tableData.ts.
 */
import { type ReactNode } from 'react';
import {
  Avatar,
  Box,
  Breadcrumbs,
  Card,
  Checkbox,
  Chip,
  Divider,
  IconButton,
  LinearProgress,
  Link,
  Stack,
  Switch,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router';
import { IconChevronDown, IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight, IconDotsVertical, IconFilter, IconSearch, IconTrash, IconChevronUp } from '@/icons';
import { ParentCard, PageContainer } from '@/components/shared';
import ImageSlot from '@/components/shared/ImageSlot';
import { authorRows } from '../data/tableData';
import type { Tone, UserRow } from '../data/tableData';

const avatarPalette = ['primary', 'info', 'success', 'warning', 'secondary'] as const;
const toneColor = (tone: Tone) => tone === 'secondary' ? 'secondary' : tone;

export const TablePageFrame = ({ title, children }: { title: string; children: ReactNode }) => (
  <PageContainer title={title} description={`${title} demonstration`}>
    <Box sx={{ maxWidth: 936, mx: 'auto' }}>
      <Card sx={{ mb: 3, px: 2.5, py: 2.25, minHeight: 68, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h4" sx={{ fontSize: '1.25rem' }}>{title}</Typography>
        <Breadcrumbs separator={<Box component="span" sx={{ width: 4, height: 4, borderRadius: '50%', bgcolor: 'text.secondary' }} />} aria-label="breadcrumb">
          <Link component={RouterLink} to="/" underline="none" color="text.primary" sx={{ fontSize: '0.875rem' }}>Home</Link>
          <Typography color="text.primary" sx={{ fontSize: '0.875rem' }}>{title}</Typography>
        </Breadcrumbs>
      </Card>
      {children}
    </Box>
  </PageContainer>
);

export const TableCard = ({ title, children, sx }: { title: string; children: ReactNode; sx?: object }) => (
  <ParentCard title={title} sx={sx} contentSx={{ p: 2.5, '&:last-child': { pb: 2.5 } }}>{children}</ParentCard>
);

export const UserAvatar = ({ name, index = 0, size = 32 }: { name: string; index?: number; size?: number }) => {
  const theme = useTheme();
  const color = avatarPalette[index % avatarPalette.length];
  const short = name.split(' ').map((part) => part[0]).slice(0, 2).join('');
  return <Avatar sx={{ width: size, height: size, fontSize: size < 32 ? 11 : 12, bgcolor: theme.palette[color].light, color: theme.palette[color].dark }}>{short}</Avatar>;
};

export const TeamAvatars = ({ letters }: { letters: string[] }) => (
  <Stack direction="row" sx={{ '& > * + *': { ml: -0.75 } }}>
    {letters.map((letter, index) => <Avatar key={`${letter}-${index}`} sx={{ width: 30, height: 30, fontSize: 12, border: 2, borderColor: 'background.paper', bgcolor: ['grey.400', 'info.main', 'warning.main', 'error.main'][index % 4], color: 'common.white' }}>{letter}</Avatar>)}
  </Stack>
);

export const StatusChip = ({ label, tone, outlined = false }: { label: string; tone: Tone; outlined?: boolean }) => (
  <Chip size="small" label={label} variant={outlined ? 'outlined' : 'filled'} sx={{ height: 22, borderRadius: 1.5, fontSize: '0.6875rem', borderColor: `${toneColor(tone)}.main`, ...(outlined ? { color: `${toneColor(tone)}.main` } : { bgcolor: `${toneColor(tone)}.light`, color: `${toneColor(tone)}.main` }) }} />
);

export const DenseToggle = ({ checked, onChange }: { checked: boolean; onChange: (checked: boolean) => void }) => (
  <Stack direction="row" alignItems="center" spacing={0.75} sx={{ mt: 2.5 }}>
    <Switch size="small" checked={checked} onChange={(event) => onChange(event.target.checked)} inputProps={{ 'aria-label': 'Dense padding' }} />
    <Typography variant="body2" data-dense-label onClick={() => onChange(!checked)}>Dense padding</Typography>
  </Stack>
);

export const TeamLeadCell = ({ row, index, basic = false }: { row: UserRow; index: number; basic?: boolean }) => (
  <Stack direction="row" alignItems="center" spacing={1.25}>
    <UserAvatar name={row.name} index={index} size={32} />
    <Box>
      <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, lineHeight: 1.25 }}>{row.name}</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.2 }}>{basic ? row.role : row.email}</Typography>
    </Box>
  </Stack>
);

export const MoreButton = () => <IconButton size="small" aria-label="More options"><IconDotsVertical size={17} /></IconButton>;

export const BasicUsersTable = ({ rows, dense = false, enhanced = false }: { rows: UserRow[]; dense?: boolean; enhanced?: boolean }) => (
  <TableContainer>
    <Table size={dense ? 'small' : 'medium'}>
      <TableHead><TableRow>
        {enhanced && <TableCell padding="checkbox"><Checkbox size="small" /></TableCell>}
        <TableCell>{enhanced ? 'Team Lead' : 'Users'}</TableCell><TableCell>Project Name</TableCell><TableCell>Team</TableCell><TableCell>{enhanced ? 'Status' : 'Status'}</TableCell>{enhanced && <TableCell>Weeks</TableCell>}<TableCell>Budget</TableCell>
      </TableRow></TableHead>
      <TableBody>{rows.map((row, index) => <TableRow hover key={row.name}>
        {enhanced && <TableCell padding="checkbox"><Checkbox size="small" /></TableCell>}
        <TableCell><TeamLeadCell row={row} index={index} basic={!enhanced} /></TableCell>
        <TableCell>{row.project}</TableCell><TableCell><TeamAvatars letters={row.team} /></TableCell>
        <TableCell><StatusChip label={row.status} tone={row.tone} /></TableCell>{enhanced && <TableCell>{row.weeks}</TableCell>}<TableCell sx={{ fontWeight: 600 }}>{row.budget}</TableCell>
      </TableRow>)}</TableBody>
    </Table>
  </TableContainer>
);

export const InvoiceTable = () => {
  const theme = useTheme();
  return <TableContainer><Table><TableHead><TableRow><TableCell>Invoice</TableCell><TableCell>Status</TableCell><TableCell>Customer</TableCell><TableCell>Progress</TableCell><TableCell /></TableRow></TableHead><TableBody>{[
    { invoice: 'INV-3066', status: 'paid', tone: 'info' as Tone, customer: 'Olivia Rhye', email: 'olivia@ui.com', progress: 60 },
    { invoice: 'INV-3067', status: 'cancelled', tone: 'error' as Tone, customer: 'Barbara Steele', email: 'steele@ui.com', progress: 30 },
    { invoice: 'INV-3068', status: 'paid', tone: 'info' as Tone, customer: 'Leonard Gordon', email: 'olivia@ui.com', progress: 45 },
    { invoice: 'INV-3069', status: 'refunded', tone: 'secondary' as Tone, customer: 'Evelyn Pope', email: 'steele@ui.com', progress: 37 },
    { invoice: 'INV-3070', status: 'cancelled', tone: 'error' as Tone, customer: 'Tommy Garza', email: 'olivia@ui.com', progress: 87 },
    { invoice: 'INV-3071', status: 'refunded', tone: 'secondary' as Tone, customer: 'Isabel Vasquez', email: 'steele@ui.com', progress: 32 },
  ].map((row, index) => <TableRow hover key={row.invoice}><TableCell sx={{ fontWeight: 600 }}>{row.invoice}</TableCell><TableCell><StatusChip label={row.status} tone={row.tone} /></TableCell><TableCell><TeamLeadCell row={{ ...row, name: row.customer, project: '', team: [], status: '', tone: 'info', budget: '' }} index={index} /></TableCell><TableCell sx={{ minWidth: 190 }}><Stack direction="row" alignItems="center" spacing={1.5}><LinearProgress variant="determinate" value={row.progress} sx={{ width: 100, bgcolor: 'action.hover', '& .MuiLinearProgress-bar': { bgcolor: theme.palette.primary.main } }} /><Typography variant="body2">{row.progress}%</Typography></Stack></TableCell><TableCell><MoreButton /></TableCell></TableRow>)}</TableBody></Table></TableContainer>;
};

export const AuthorsTable = () => <TableContainer><Table><TableHead><TableRow><TableCell>Authors</TableCell><TableCell>Courses</TableCell><TableCell>Users</TableCell><TableCell /></TableRow></TableHead><TableBody>{authorRows.map(([title, subtitle, tags, total], index) => <TableRow key={title}><TableCell><Stack direction="row" spacing={1.5} alignItems="center"><Avatar sx={{ width: 34, height: 34, bgcolor: ['grey.600', 'grey.200', 'warning.light', 'info.light'][index] }} /><Box><Typography sx={{ fontWeight: 600, fontSize: 13 }}>{title}</Typography><Typography variant="body2">{subtitle}</Typography></Box></Stack></TableCell><TableCell><Stack direction="row" spacing={0.75}>{tags.map((tag) => <StatusChip key={tag} label={tag} tone={tag === 'Bootstrap' ? 'info' : tag === 'PHP' ? 'info' : index === 2 ? 'success' : 'error'} />)}</Stack></TableCell><TableCell>{total}</TableCell><TableCell><MoreButton /></TableCell></TableRow>)}</TableBody></Table></TableContainer>;

export const ProductImage = ({ id, large = false }: { id: string; large?: boolean }) => <ImageSlot id={id} width={large ? 72 : 48} height={large ? 56 : 48} shape={large ? 'rounded' : 'circle'} compact sx={{ bgcolor: 'grey.100' }} />;

export const ChevronToggle = ({ open, onClick, label = 'row' }: { open: boolean; onClick: () => void; label?: string }) => <IconButton size="small" onClick={onClick} aria-label={`${open ? 'Collapse' : 'Expand'} ${label}`}>{open ? <IconChevronUp size={16} /> : <IconChevronDown size={16} />}</IconButton>;

export const PageFilterIcon = () => <IconButton size="small" aria-label="Filter"><IconFilter size={18} /></IconButton>;
export const SearchGlyph = () => <IconSearch size={17} />;

export const PaginationBar = ({ count, page, rowsPerPage, onPageChange }: { count: number; page: number; rowsPerPage: number; onPageChange: (page: number) => void }) => (
  <TablePagination component="div" count={count} page={page} rowsPerPage={rowsPerPage} rowsPerPageOptions={[5]} onPageChange={(_, next) => onPageChange(next)} onRowsPerPageChange={() => undefined} labelRowsPerPage="Rows per page:" sx={{ '& .MuiTablePagination-toolbar': { minHeight: 48, px: 1 }, '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': { fontSize: 12 } }} />
);

export const PaginationButtons = ({ page, pages, onPage }: { page: number; pages: number; onPage: (page: number) => void }) => (
  <Stack direction="row" spacing={0.5}><IconButton size="small" disabled={page === 0} onClick={() => onPage(0)}><IconChevronsLeft size={16} /></IconButton><IconButton size="small" disabled={page === 0} onClick={() => onPage(page - 1)}><IconChevronLeft size={16} /></IconButton><IconButton size="small" disabled={page >= pages - 1} onClick={() => onPage(page + 1)}><IconChevronRight size={16} /></IconButton><IconButton size="small" disabled={page >= pages - 1} onClick={() => onPage(pages - 1)}><IconChevronsRight size={16} /></IconButton></Stack>
);

export const FixedHeaderTable = () => <TableContainer sx={{ maxHeight: 356, overflow: 'auto' }}><Table stickyHeader><TableHead><TableRow><TableCell>Products</TableCell><TableCell>Review</TableCell><TableCell>Earnings</TableCell><TableCell>Action</TableCell></TableRow></TableHead><TableBody>{[
  ['tables.product.butterscotch', 'Is it good butterscotch ice-cream?', 'Ice-Cream, Milk, Powder', 'Good', '65% sold', '$546,000', 'primary'],
  ['tables.product.tomato', 'Supreme fresh tomato available', 'Market, Mall', 'Excellent', '98% sold', '$780,000', 'success'],
  ['tables.product.gucci', 'Red color candy from Gucci', 'Chocolate, Yummy', 'Average', '46% sold', '$457,000', 'warning'],
  ['tables.product.lamp', 'Stylish night lamp for night', 'Electric, Wire, Current', 'Poor', '23% sold', '$125,000', 'error'],
].map(([image, name, subtitle, review, sold, earnings, tone]) => <TableRow key={name}><TableCell><Stack direction="row" spacing={1.5} alignItems="center"><ProductImage id={image} large /><Box><Typography sx={{ fontWeight: 600, fontSize: 13 }}>{name}</Typography><Typography variant="body2">{subtitle}</Typography></Box></Stack></TableCell><TableCell><Typography>{review}</Typography><Box sx={{ width: 76, height: 3, bgcolor: 'action.hover', my: 0.5 }}><Box sx={{ width: review === 'Excellent' ? '98%' : review === 'Good' ? '65%' : review === 'Average' ? '46%' : '23%', height: '100%', bgcolor: `${tone}.main` }} /></Box><Typography variant="body2">{sold}</Typography></TableCell><TableCell><Typography variant="body2">Earnings</Typography><Typography sx={{ fontWeight: 600 }}>{earnings}</Typography></TableCell><TableCell><IconButton size="small"><IconTrash size={16} /></IconButton></TableCell></TableRow>)}</TableBody></Table></TableContainer>;

export const EmptyTableHeader = ({ children }: { children: ReactNode }) => <TableHead sx={{ bgcolor: 'background.paper' }}>{children}</TableHead>;

export const FilterHeading = ({ title = 'Filter' }: { title?: string }) => <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ px: 2, pt: 1, pb: 0.5 }}><Typography sx={{ fontWeight: 600 }}>{title}</Typography><PageFilterIcon /></Stack>;

export const CheckboxCell = () => <Checkbox size="small" />;

export const SearchField = ({ value, onChange }: { value: string; onChange: (value: string) => void }) => <Box sx={{ width: 174, height: 30, border: 1, borderColor: 'divider', borderRadius: 1, display: 'flex', alignItems: 'center', px: 1, gap: 1 }}><SearchGlyph /><input aria-label="Search Product" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Search Product" style={{ border: 0, outline: 0, width: '100%', background: 'transparent', color: 'inherit', font: 'inherit', fontSize: 12 }} /></Box>;

export const TableDivider = () => <Divider sx={{ my: 2 }} />;

export const TinyCustomer = ({ name, index }: { name: string; index: number }) => <Stack direction="row" alignItems="center" spacing={1}><UserAvatar name={name} index={index} size={32} /><Typography sx={{ fontSize: 13, fontWeight: 600 }}>{name}</Typography></Stack>;

export const SortableHeader = ({ label, onClick }: { label: string; onClick: () => void }) => <TableCell><Box component="button" onClick={onClick} sx={{ border: 0, bgcolor: 'transparent', p: 0, font: 'inherit', fontWeight: 600, cursor: 'pointer', color: 'inherit' }}>{label}</Box></TableCell>;

export const tableHeaderSx = { bgcolor: 'background.paper' };
