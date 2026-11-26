/**
 * InvoicePrimitives — reusable cards, table, detail blocks, and form controls.
 * ----------------------------------------------------------------------------
 * Reference: 012–015, 042–044 (light admin shell captures).
 * [measured] content cards use 24px inner gutters; table rows are 60px tall;
 * summary tiles are four equal columns with 18px gaps; form uses two columns.
 * Customise: invoiceRows/defaultInvoice in data/invoiceData.ts and the named
 * spacing constants below when adapting the module to a different shell width.
 */
import { useMemo, useState } from 'react';
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  MenuItem,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { Link as RouterLink } from 'react-router';
import {
  IconCheck,
  IconClock,
  IconEdit,
  IconEye,
  IconFileInvoice,
  IconPlus,
  IconSearch,
  IconShoppingBag,
  IconTrash,
  IconTruckDelivery,
  IconX,
} from '@/icons';
import ImageSlot from '@/components/shared/ImageSlot';
import { CustomSelect, CustomTextField } from '@/components/forms/theme-elements';
import type { InvoiceItem, InvoiceRow, InvoiceStatus } from '../data/invoiceData';
import { defaultInvoice, invoiceRows } from '../data/invoiceData';

const CARD_GUTTER = 24; // [measured] 012–015, 042–044
const TABLE_ROW_HEIGHT = 62; // [measured] 012/042 list rows
const FIELD_HEIGHT = 36; // [measured] 014/015 form fields

const statusStyles = {
  Shipped: { bg: 'primary.main', color: 'primary.contrastText' },
  Delivered: { bg: 'success.main', color: 'success.contrastText' },
  Pending: { bg: 'warning.main', color: 'warning.contrastText' },
} as const;

export const InvoiceStatusChip = ({ status }: { status: InvoiceStatus }) => {
  const style = statusStyles[status];
  return <Chip size="small" label={status} sx={{ bgcolor: style.bg, color: style.color, height: 22, fontSize: 11 }} />;
};

const SummaryIcon = ({ status }: { status: 'total' | InvoiceStatus }) => {
  if (status === 'total') return <IconFileInvoice size={20} />;
  if (status === 'Shipped') return <IconShoppingBag size={20} />;
  if (status === 'Delivered') return <IconTruckDelivery size={20} />;
  return <IconClock size={20} />;
};

/** Four KPI tiles at the top of the invoice list. */
export const InvoiceSummary = () => {
  const cards = [
    { label: 'Total', value: '7 Invoices', color: 'primary' as const, status: 'total' as const },
    { label: 'Shipped', value: '3 Invoices', color: 'secondary' as const, status: 'Shipped' as const },
    { label: 'Delivered', value: '3 Invoices', color: 'success' as const, status: 'Delivered' as const },
    { label: 'Pending', value: '1 Invoices', color: 'warning' as const, status: 'Pending' as const },
  ];
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, minmax(0, 1fr))' }, gap: 2.25 }}>
      {cards.map((card) => (
        <Box
          key={card.label}
          sx={{ bgcolor: `${card.color}.light`, minHeight: 78, borderRadius: 2, px: 2, display: 'flex', alignItems: 'center', gap: 1.5 }}
        >
          <Box sx={{ width: 34, height: 34, display: 'grid', placeItems: 'center', borderRadius: '50%', color: `${card.color}.contrastText`, bgcolor: `${card.color}.main` }}>
            <SummaryIcon status={card.status} />
          </Box>
          <Box>
            <Typography sx={{ fontSize: 14, lineHeight: 1.35 }}>{card.label}</Typography>
            <Typography sx={{ fontSize: 14, lineHeight: 1.35 }}>{card.value}</Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

/** Searchable invoice table. The action icons deliberately remain compact like the source. */
export const InvoiceTable = () => {
  const [query, setQuery] = useState('');
  const filteredRows = useMemo(
    () => invoiceRows.filter((row) => `${row.id} ${row.billFrom} ${row.billTo} ${row.status}`.toLowerCase().includes(query.toLowerCase())),
    [query],
  );
  return (
    <Box sx={{ mt: 2.25 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1.25 }}>
        <TextField
          size="small"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search"
          inputProps={{ 'aria-label': 'Search invoices' }}
          sx={{ width: 178, '& .MuiOutlinedInput-root': { borderRadius: 2, height: 32 }, '& input': { py: 0.5, fontSize: 12 } }}
          InputProps={{ endAdornment: <InputAdornment position="end"><IconSearch size={16} /></InputAdornment> }}
        />
        <Button component={RouterLink} to="/apps/invoice/create" variant="contained" size="small" startIcon={<IconPlus size={16} />}>
          New Invoice
        </Button>
      </Stack>
      <Box sx={{ overflowX: 'auto' }}>
        <Table size="small" sx={{ minWidth: 720 }}>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox"><Box component="input" type="checkbox" aria-label="Select all invoices" sx={{ width: 16, height: 16, accentColor: 'primary.main' }} /></TableCell>
              <TableCell>Id</TableCell><TableCell>Bill From</TableCell><TableCell>Bill To</TableCell><TableCell>Total Cost</TableCell><TableCell>Status</TableCell><TableCell align="center">Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredRows.map((row) => <InvoiceTableRow key={row.id} row={row} />)}
          </TableBody>
        </Table>
      </Box>
    </Box>
  );
};

const InvoiceTableRow = ({ row }: { row: InvoiceRow }) => (
  <TableRow hover sx={{ height: TABLE_ROW_HEIGHT }}>
    <TableCell padding="checkbox"><Box component="input" type="checkbox" aria-label={`Select invoice ${row.id}`} sx={{ width: 16, height: 16, accentColor: 'primary.main' }} /></TableCell>
    <TableCell sx={{ fontWeight: 600 }}>{row.id}</TableCell>
    <TableCell>{row.billFrom}</TableCell><TableCell color="text.secondary">{row.billTo}</TableCell><TableCell>{row.totalCost}</TableCell>
    <TableCell><InvoiceStatusChip status={row.status} /></TableCell>
    <TableCell align="center">
      <Stack direction="row" justifyContent="center" spacing={0.3}>
        <IconButton aria-label={`Edit invoice ${row.id}`} size="small" component={RouterLink} to="/apps/invoice/edit/PineappleInc" sx={{ color: 'success.main' }}><IconEdit size={17} /></IconButton>
        <IconButton aria-label={`View invoice ${row.id}`} size="small" component={RouterLink} to="/apps/invoice/detail/PineappleInc" sx={{ color: 'primary.main' }}><IconEye size={17} /></IconButton>
        <IconButton aria-label={`Delete invoice ${row.id}`} size="small" sx={{ color: 'error.main' }}><IconTrash size={17} /></IconButton>
      </Stack>
    </TableCell>
  </TableRow>
);

export const InvoiceBrand = () => (
  <Stack direction="row" alignItems="center" spacing={1.25}>
    <ImageSlot id="invoice.detail.brand-logo" width={26} height={30} shape="rect" compact />
    <Typography sx={{ fontSize: 18, fontWeight: 700 }}>Spike Admin</Typography>
  </Stack>
);

export const InvoiceDetailCard = () => (
  <Card>
    <CardContent sx={{ p: `${CARD_GUTTER}px !important` }}>
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" sx={{ pb: 2.25 }}>
        <Box><Typography sx={{ fontWeight: 600, fontSize: 16 }}># 101</Typography><Chip label="Tuesday, November 24, 2026" variant="outlined" size="small" sx={{ mt: 0.75, fontSize: 10, height: 20 }} /></Box>
        <InvoiceBrand />
        <InvoiceStatusChip status="Shipped" />
      </Stack>
      <Divider />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.25, mt: 2.25 }}>
        <AddressCard title="From :" lines={[defaultInvoice.billFrom, defaultInvoice.fromEmail, defaultInvoice.fromAddress, defaultInvoice.fromPhone]} />
        <AddressCard title="To :" lines={[defaultInvoice.billTo, defaultInvoice.toEmail, defaultInvoice.toAddress, defaultInvoice.toPhone]} />
      </Box>
      <InvoiceItemsReadOnly />
      <InvoiceTotals />
      <Stack direction="row" justifyContent="flex-end" spacing={1} sx={{ mt: 2.25 }}>
        <Button component={RouterLink} to="/apps/invoice/edit/PineappleInc" variant="contained" color="secondary" size="small">Edit Invoice</Button>
        <Button component={RouterLink} to="/apps/invoice/list" variant="contained" size="small">Back to Invoice List</Button>
      </Stack>
    </CardContent>
  </Card>
);

const AddressCard = ({ title, lines }: { title: string; lines: string[] }) => (
  <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, minHeight: 160, px: 2.25, py: 2 }}>
    <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 1.25 }}>{title}</Typography>
    {lines.map((line) => <Typography key={line} color="text.secondary" sx={{ fontSize: 13, lineHeight: 1.65 }}>{line}</Typography>)}
  </Box>
);

const InvoiceItemsReadOnly = () => (
  <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflow: 'hidden', mt: 2.25 }}>
    <Box sx={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', px: 1.5, py: 1.75, borderBottom: 1, borderColor: 'divider' }}>
      {['Item Name', 'Unit Price', 'Unit', 'Total Cost'].map((label, index) => <Typography key={label} sx={{ fontSize: 12, fontWeight: 600, textAlign: index === 3 ? 'end' : 'start' }}>{label}</Typography>)}
    </Box>
    <Box sx={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr 1fr 1fr', px: 1.5, py: 2.5 }}>
      <Typography sx={{ fontSize: 13 }}>Courge</Typography><Typography sx={{ fontSize: 13 }}>10</Typography><Typography sx={{ fontSize: 13 }}>9</Typography><Typography sx={{ fontSize: 13, textAlign: 'end' }}>90</Typography>
    </Box>
  </Box>
);

export const InvoiceTotals = ({ subtotal = 90, vat = 9, total = 99 }: { subtotal?: number; vat?: number; total?: number }) => (
  <Box sx={{ bgcolor: 'primary.light', borderRadius: 2, minHeight: 136, mt: 2.25, px: 2.5, py: 2, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', justifyContent: 'center', gap: 1.15 }}>
    <Typography sx={{ fontSize: 12 }}>Sub Total: <Box component="span" sx={{ display: 'inline-block', width: 38, textAlign: 'end' }}>{subtotal}</Box></Typography>
    <Typography sx={{ fontSize: 12 }}>Vat: <Box component="span" sx={{ display: 'inline-block', width: 38, textAlign: 'end' }}>{vat}</Box></Typography>
    <Typography sx={{ fontSize: 12 }}>Grand Total: <Box component="span" sx={{ display: 'inline-block', width: 38, textAlign: 'end' }}>{total}</Box></Typography>
  </Box>
);

type EditorMode = 'create' | 'edit';

/** Invoice create/edit form, with local add-item and remove-item interactions. */
export const InvoiceEditor = ({ mode }: { mode: EditorMode }) => {
  const isCreate = mode === 'create';
  const [status, setStatus] = useState<InvoiceStatus>(isCreate ? 'Pending' : defaultInvoice.status);
  const [items, setItems] = useState<InvoiceItem[]>(isCreate ? [{ name: '', unitPrice: 0, units: 0 }] : defaultInvoice.items);
  const [billFrom, setBillFrom] = useState(isCreate ? '' : defaultInvoice.billFrom);
  const [billTo, setBillTo] = useState(isCreate ? '' : defaultInvoice.billTo);
  const [fromAddress, setFromAddress] = useState(isCreate ? '' : defaultInvoice.fromAddress);
  const [toAddress, setToAddress] = useState(isCreate ? '' : defaultInvoice.toAddress);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.units, 0);
  const vat = Math.round(subtotal * 0.1);
  return (
    <Card>
      <CardContent sx={{ p: `${CARD_GUTTER}px !important` }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ pb: 2.25 }}>
          <Typography sx={{ fontSize: 16, fontWeight: 600 }}># {isCreate ? 108 : 101}</Typography>
          <Stack direction="row" spacing={1}><Button variant="outlined" color="error" size="small" startIcon={<IconX size={15} />}>Cancel</Button><Button variant="contained" size="small" startIcon={<IconCheck size={15} />}>{isCreate ? 'Create Invoice' : 'Save'}</Button></Stack>
        </Stack>
        <Divider />
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ py: 2.5, borderBottom: 1, borderColor: 'divider' }}>
          <Box><Typography sx={{ fontSize: 13, fontWeight: 600, mb: 0.75 }}>Order Status</Typography><CustomSelect size="small" value={status} onChange={(event) => setStatus(event.target.value as InvoiceStatus)} sx={{ minWidth: 82, height: FIELD_HEIGHT, fontSize: 12 }}><MenuItem value="Pending">Pending</MenuItem><MenuItem value="Shipped">Shipped</MenuItem><MenuItem value="Delivered">Delivered</MenuItem></CustomSelect></Box>
          <Box sx={{ textAlign: 'end' }}><Typography sx={{ fontSize: 12, fontWeight: 600 }}>Order Date</Typography><Typography sx={{ fontSize: 12, mt: 0.5 }}>Tuesday, November 24, 2026</Typography></Box>
        </Stack>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2.25, mt: 2.5 }}>
          <EditorField label="Bill From" value={billFrom} onChange={setBillFrom} />
          <EditorField label="Bill To" value={billTo} onChange={setBillTo} />
          <EditorField label="From Address" value={fromAddress} onChange={setFromAddress} />
          <EditorField label="Bill To Address" value={toAddress} onChange={setToAddress} />
        </Box>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 2.5, mb: 1 }}><Typography sx={{ fontSize: 14, fontWeight: 600 }}>Items Details :</Typography><Button size="small" variant="contained" startIcon={<IconPlus size={15} />} onClick={() => setItems((current) => [...current, { name: '', unitPrice: 0, units: 0 }])}>Add Item</Button></Stack>
        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, overflow: 'hidden' }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr .75fr .55fr', gap: 2, px: 1.5, py: 1.25, borderBottom: 1, borderColor: 'divider' }}>{['Item Name', 'Unit Price', 'Units', 'Total Cost', 'Actions'].map((label) => <Typography key={label} sx={{ fontSize: 12, fontWeight: 600 }}>{label}</Typography>)}</Box>
          {items.map((item, index) => <EditorItemRow key={`${index}-${item.name}`} item={item} index={index} onChange={(next) => setItems((current) => current.map((existing, itemIndex) => itemIndex === index ? next : existing))} onRemove={() => setItems((current) => current.length === 1 ? current : current.filter((_, itemIndex) => itemIndex !== index))} />)}
        </Box>
        <InvoiceTotals subtotal={subtotal} vat={vat} total={subtotal + vat} />
      </CardContent>
    </Card>
  );
};

const EditorField = ({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) => <Box><Typography sx={{ fontSize: 13, fontWeight: 600, mb: 0.75 }}>{label}</Typography><CustomTextField fullWidth size="small" value={value} onChange={(event) => onChange(event.target.value)} sx={{ '& .MuiOutlinedInput-root': { height: FIELD_HEIGHT }, '& input': { fontSize: 12 } }} /></Box>;

const EditorItemRow = ({ item, index, onChange, onRemove }: { item: InvoiceItem; index: number; onChange: (item: InvoiceItem) => void; onRemove: () => void }) => <Box sx={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr .75fr .55fr', gap: 2, alignItems: 'center', px: 1.5, py: 1.5 }}><CustomTextField aria-label={`Item name ${index + 1}`} size="small" placeholder="Item Name" value={item.name} onChange={(event) => onChange({ ...item, name: event.target.value })} sx={{ '& input': { fontSize: 12 } }} /><CustomTextField aria-label={`Unit price ${index + 1}`} type="number" size="small" value={item.unitPrice} onChange={(event) => onChange({ ...item, unitPrice: Number(event.target.value) })} sx={{ '& input': { fontSize: 12 } }} /><CustomTextField aria-label={`Units ${index + 1}`} type="number" size="small" value={item.units} onChange={(event) => onChange({ ...item, units: Number(event.target.value) })} sx={{ '& input': { fontSize: 12 } }} /><Typography sx={{ fontSize: 13 }}>{item.unitPrice * item.units}</Typography><Stack direction="row" spacing={0.3}><IconButton size="small" color="primary" aria-label={`Duplicate item ${index + 1}`} onClick={() => onChange({ ...item })}><IconPlus size={17} /></IconButton><IconButton size="small" color="error" aria-label={`Remove item ${index + 1}`} onClick={onRemove}><IconTrash size={17} /></IconButton></Stack></Box>;

export const RbacAccessCard = () => {
  const [role, setRole] = useState('Admin');
  return <Card><Box sx={{ px: 2.5, py: 2.1 }}><Typography sx={{ fontSize: 16, fontWeight: 600 }}>Permission Base Access with CASL</Typography></Box><Divider /><CardContent sx={{ p: `${CARD_GUTTER}px !important` }}><Stack direction="row" spacing={1} sx={{ mb: 1.5 }}>{['Admin', 'Manager', 'Subscriber'].map((name) => <Button key={name} size="small" variant={role === name ? 'contained' : 'outlined'} sx={{ py: 0.8 }} onClick={() => setRole(name)}>{name}</Button>)}</Stack><Box sx={{ bgcolor: 'primary.light', borderRadius: 2, px: 1.5, py: 1.7, mb: 1.25 }}><Typography sx={{ fontSize: 12 }}>CanEdit</Typography><Typography sx={{ fontSize: 12 }}>CanDelete</Typography></Box><Stack spacing={1.9}>{['New York, 5684 Max Summit', 'Manhatten York, 5684 Max Summit', 'Canada street York, 5684 Max Summit', 'Delhi street, 5684 Max Summit', 'UP Chawk, 5684 Max Summit'].map((location) => <Stack key={location} direction="row" alignItems="center" spacing={1}><Typography sx={{ fontSize: 12, minWidth: 158 }}>{location}</Typography><Chip label="Can-edit" size="small" sx={{ bgcolor: 'primary.light', color: 'primary.main', fontSize: 11 }} /><Chip label="Can-delete" size="small" sx={{ bgcolor: 'primary.light', color: 'primary.main', fontSize: 11 }} /></Stack>)}</Stack></CardContent></Card>;
};

export const InvoiceListCard = () => <Card><CardContent sx={{ p: `${CARD_GUTTER}px !important` }}><InvoiceSummary /><InvoiceTable /></CardContent></Card>;
