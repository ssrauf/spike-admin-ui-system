/**
 * TableVisuals — shared visual primitives for the React (TanStack) table pages.
 * ----------------------------------------------------------------------------
 * Reference: 084–095 (light)
 * [measured] content cards are 936px wide in the boxed desktop shell; headers
 * are 54px, normal rows 56px, dense rows 49px, and card padding is 0.
 * Customise: route wrappers pass a TableKind; row content lives in data/tableData.ts.
 */
import { Fragment, useMemo, useState, type ReactNode } from 'react';
import {
  Box, Button, Card, Checkbox, FormControl, IconButton, InputAdornment, LinearProgress,
  MenuItem, Select, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography,
} from '@mui/material';
import { getCoreRowModel, getFilteredRowModel, getSortedRowModel, useReactTable, type SortingState } from '@tanstack/react-table';
import { PageContainer, Breadcrumb } from '@/components/shared';
import ImageSlot from '@/components/shared/ImageSlot';
import { IconChevronDown, IconChevronLeft, IconChevronRight, IconChevronsLeft, IconChevronsRight, IconDownload, IconEdit, IconGripVertical, IconSearch } from '@/icons';
import { denseRows, editableRows, invoiceRows, paginationRows, projectRows, type AvatarName, type ProjectRow, type Status } from '../data/tableData';

export type TableKind = 'dense' | 'filter' | 'selection' | 'pagination' | 'sorting' | 'visibility' | 'drag' | 'editable' | 'empty' | 'expanding' | 'sticky';

const AVATAR_SIZE = 34; // [measured] reference table avatars are 34px circles.
const ROW_HEIGHT = 56; // [measured] 087, 090–095 regular table rows.
const DENSE_ROW_HEIGHT = 49; // [measured] 084 compact table rows.

const statusTone = (status: Status): 'success' | 'warning' | 'info' | 'error' | 'secondary' => {
  if (status === 'Active' || status === 'Paid') return 'success';
  if (status === 'Pending') return 'warning';
  if (status === 'Completed') return 'info';
  if (status === 'Cancel' || status === 'Cancelled') return 'error';
  return 'secondary';
};

const StatusChip = ({ status }: { status: Status }) => {
  const icon = status === 'Paid' ? '✓' : status === 'Cancelled' ? '×' : status === 'Refunded' ? '↶' : status === 'Cancel' ? '×' : status === 'Offline' ? '◷' : '';
  return <Box component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.45, px: 1, py: 0.35, borderRadius: 1, bgcolor: `${statusTone(status)}.light`, color: `${statusTone(status)}.main`, fontSize: '0.6875rem', lineHeight: 1.25, whiteSpace: 'nowrap' }}>
    {icon && <Typography component="span" sx={{ fontSize: '0.75rem', lineHeight: 1 }}>{icon}</Typography>}{status}
  </Box>;
};

const AvatarCell = ({ avatar, name, role, dense = false }: { avatar: AvatarName; name: string; role?: string; dense?: boolean }) => (
  <Stack direction="row" alignItems="center" spacing={1.25}>
    <ImageSlot id={`react-tables.avatar.${avatar}`} width={dense ? 34 : AVATAR_SIZE} height={dense ? 34 : AVATAR_SIZE} shape="circle" compact />
    <Box sx={{ minWidth: 0 }}>
      <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, lineHeight: 1.25, whiteSpace: 'nowrap' }}>{name}</Typography>
      {role && <Typography color="text.secondary" sx={{ fontSize: '0.75rem', lineHeight: 1.2, whiteSpace: 'nowrap' }}>{role}</Typography>}
    </Box>
  </Stack>
);

const TeamStack = ({ teams }: { teams: string[] }) => {
  const colors: Array<'secondary' | 'error' | 'primary' | 'warning'> = ['secondary', 'error', 'primary', 'warning'];
  return <Stack direction="row" sx={{ '& > * + *': { ml: '-5px' } }}>{teams.map((team, index) => <Box key={`${team}-${index}`} sx={{ width: 30, height: 30, borderRadius: '50%', display: 'grid', placeItems: 'center', bgcolor: `${colors[index % colors.length]}.main`, color: `${colors[index % colors.length]}.contrastText`, border: '2px solid', borderColor: 'background.paper', fontSize: '0.875rem' }}>{team}</Box>)}</Stack>;
};

const DenseTeams = ({ teams }: { teams: string[] }) => {
  const tones: Array<'primary' | 'secondary' | 'success' | 'error' | 'info'> = ['primary', 'secondary', 'success', 'error', 'info'];
  return <Stack direction="row" spacing={0.5}>{teams.map((team, index) => <Box key={team} component="span" sx={{ px: 1, py: 0.35, borderRadius: 1, bgcolor: `${tones[index % tones.length]}.main`, color: `${tones[index % tones.length]}.contrastText`, fontSize: '0.6875rem', lineHeight: 1.25, whiteSpace: 'nowrap' }}>{team}</Box>)}</Stack>;
};

const ProgressCell = ({ value }: { value: number }) => <Stack direction="row" alignItems="center" spacing={1.5} sx={{ minWidth: 136 }}><LinearProgress variant="determinate" value={value} sx={{ width: 70, bgcolor: 'grey.100', height: 3 }} /><Typography color="text.secondary" sx={{ fontSize: '0.75rem' }}>{value}%</Typography></Stack>;

const CardHeader = ({ title }: { title: string }) => <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ height: 54, px: 1.5 }}><Typography sx={{ fontSize: '1rem', fontWeight: 600 }}>{title}</Typography><IconButton aria-label="download table" size="small" sx={{ color: 'text.secondary' }}><IconDownload size={19} stroke={1.5} /></IconButton></Stack>;
const TableCard = ({ title, children, sx }: { title: string; children: ReactNode; sx?: object }) => <Card sx={{ overflow: 'hidden', ...sx }}><CardHeader title={title} />{children}</Card>;

const PageFrame = ({ title, kind, children }: { title: string; kind: TableKind; children: ReactNode }) => {
  const breadcrumb = kind === 'dense' || kind === 'expanding' ? 'Basic React Table' : `${title.replace(' Table', '')} React Table`;
  return <PageContainer title={title} description={`${title} example`}><Breadcrumb title={title} items={[{ to: '/', title: 'Home' }, { title: breadcrumb }]} />{children}</PageContainer>;
};

const ProjectTable = ({ rows, dense = false, showDrag = false, showExpand = false, sticky = false, hidden = {}, editable = false, userHeader = 'Users', selected, onSelect, expanded, onExpand, onEdit }: {
  rows: ProjectRow[]; dense?: boolean; showDrag?: boolean; showExpand?: boolean; sticky?: boolean; hidden?: Record<string, boolean>; editable?: boolean; userHeader?: string;
  selected?: Record<number, boolean>; onSelect?: (id: number) => void; expanded?: number | null; onExpand?: (id: number) => void; onEdit?: (id: number, project: string) => void;
}) => {
  const table = useReactTable({ data: rows, columns: [], getCoreRowModel: getCoreRowModel() });
  const visibleRows = table.getRowModel().rows;
  return <Box sx={{ overflowX: 'auto', maxHeight: sticky ? 280 : undefined }}><Table stickyHeader={sticky} size={dense ? 'small' : 'medium'} sx={{ width: '100%', minWidth: 760, tableLayout: 'fixed', '& .MuiTableCell-root': { height: dense ? DENSE_ROW_HEIGHT : ROW_HEIGHT, py: dense ? 0.75 : 1.1, px: 1.5 } }}><TableHead><TableRow>
    {showDrag && <TableCell sx={{ width: 34 }} />}{showExpand && <TableCell sx={{ width: 42 }} />}{onSelect && <TableCell padding="checkbox" sx={{ width: 42 }}><Checkbox size="small" aria-label="select all" /> </TableCell>}
    {!hidden.name && <TableCell sx={{ width: showDrag || showExpand ? '29%' : '31%' }}>{userHeader}</TableCell>}{!hidden.project && <TableCell sx={{ width: '28%' }}>Project Name</TableCell>}{!hidden.teams && <TableCell sx={{ width: '17%' }}>Team</TableCell>}{!hidden.status && <TableCell sx={{ width: '15%' }}>Status</TableCell>}{!hidden.budget && <TableCell sx={{ width: '12%' }}>Budget</TableCell>}{editable && <TableCell sx={{ width: '10%' }}>edit</TableCell>}
  </TableRow></TableHead><TableBody>{visibleRows.map((row) => { const item = row.original; return <Fragment key={item.id}><TableRow hover sx={{ '&:last-child td': { borderBottom: 0 } }}>
    {showDrag && <TableCell sx={{ width: 34, px: 1 }}><IconGripVertical size={16} stroke={1.7} /></TableCell>}{showExpand && <TableCell sx={{ width: 42, px: 1 }}><IconButton size="small" aria-label="expand row" onClick={() => onExpand?.(item.id)}>{expanded === item.id ? <IconChevronDown size={17} /> : <IconChevronRight size={17} />}</IconButton></TableCell>}{onSelect && <TableCell padding="checkbox" sx={{ width: 42 }}><Checkbox size="small" checked={Boolean(selected?.[item.id])} onChange={() => onSelect(item.id)} /></TableCell>}
    {!hidden.name && <TableCell><AvatarCell avatar={item.avatar} name={item.name} role={item.role} dense={dense} /></TableCell>}{!hidden.project && <TableCell>{editable ? <TextField variant="standard" defaultValue={item.project} onBlur={(event) => onEdit?.(item.id, event.target.value)} InputProps={{ disableUnderline: true }} sx={{ '& input': { fontSize: '0.875rem', py: 0 } }} /> : <Typography sx={{ fontSize: '0.875rem' }}>{item.project}</Typography>}</TableCell>}{!hidden.teams && <TableCell><TeamStack teams={item.teams} /></TableCell>}{!hidden.status && <TableCell><StatusChip status={item.status} /></TableCell>}{!hidden.budget && <TableCell><Typography sx={{ fontSize: '0.875rem', fontWeight: 600 }}>{item.budget}</Typography></TableCell>}{editable && <TableCell><IconButton size="small" aria-label={`edit ${item.name}`} color="primary"><IconEdit size={18} /></IconButton></TableCell>}
  </TableRow>{showExpand && expanded === item.id && <TableRow><TableCell colSpan={7} sx={{ py: 2.5, px: 3 }}><Typography sx={{ fontWeight: 600, mb: 1 }}>Details:</Typography><Stack spacing={0.25}><Typography sx={{ fontSize: '0.75rem' }}>Avatar:</Typography><ImageSlot id={`react-tables.avatar.${item.avatar}`} width={34} height={34} shape="circle" compact /><Typography sx={{ fontSize: '0.75rem', mt: 0.75 }}>Name: {item.name}</Typography><Typography sx={{ fontSize: '0.75rem' }}>Post: {item.role}</Typography><Typography sx={{ fontSize: '0.75rem' }}>Project Name: {item.project}</Typography><Typography sx={{ fontSize: '0.75rem' }}>Status:</Typography><Box><StatusChip status={item.status} /></Box><Typography sx={{ fontSize: '0.75rem', mt: 0.75 }}>Teams:</Typography><Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: -1.5 }}><TeamStack teams={item.teams} /></Box><Typography sx={{ fontSize: '0.75rem', mt: 0.5 }}>Budget: {item.budget}</Typography></Stack></TableCell></TableRow>}</Fragment>; })}</TableBody></Table></Box>;
};

const Footer = ({ total = 17 }: { total?: number }) => <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2.5, py: 1.5 }}><Stack direction="row" alignItems="center" spacing={1}><Button size="small" variant="contained">Force Rerender</Button><Typography color="text.secondary" sx={{ fontSize: '0.75rem' }}>{total} Rows</Typography></Stack><Stack direction="row" alignItems="center" spacing={1}><Typography color="text.secondary" sx={{ fontSize: '0.75rem' }}>Page&nbsp; 1 of 2&nbsp; | Go to page:</Typography><TextField size="small" defaultValue="1" sx={{ width: 140, '& .MuiOutlinedInput-root': { borderRadius: 2 } }} /><FormControl size="small" sx={{ minWidth: 54 }}><Select defaultValue={10} IconComponent={IconChevronDown}><MenuItem value={10}>10</MenuItem><MenuItem value={20}>20</MenuItem></Select></FormControl><IconButton size="small"><IconChevronsLeft size={17} /></IconButton><IconButton size="small"><IconChevronLeft size={17} /></IconButton><IconButton size="small"><IconChevronRight size={17} /></IconButton><IconButton size="small"><IconChevronsRight size={17} /></IconButton></Stack></Stack>;

const DenseTable = () => <TableCard title="Dense Table"><Stack sx={{ px: 2.5, py: 1.5, borderBottom: 1, borderColor: 'divider' }}><Button variant="contained" size="small" sx={{ alignSelf: 'flex-start' }}>Toggle Density</Button></Stack><Table size="small" sx={{ width: '100%', tableLayout: 'fixed', '& .MuiTableCell-root': { height: DENSE_ROW_HEIGHT, py: 0.5, px: 1.5 } }}><TableHead><TableRow><TableCell>Customer</TableCell><TableCell>Status</TableCell><TableCell>Email Address</TableCell><TableCell>Teams</TableCell></TableRow></TableHead><TableBody>{denseRows.map((row) => <TableRow key={row.id}><TableCell><AvatarCell avatar={row.avatar} name={row.name} role={`@${row.name.split(' ')[0].toLowerCase()}`} dense /></TableCell><TableCell><StatusChip status={row.status} /></TableCell><TableCell><Typography sx={{ fontSize: '0.875rem' }}>{row.email}</Typography></TableCell><TableCell><DenseTeams teams={row.teams} /></TableCell></TableRow>)}</TableBody></Table></TableCard>;

const InvoiceTable = ({ filter = false, sorting = false }: { filter?: boolean; sorting?: boolean }) => {
  const [query, setQuery] = useState(''); const [sortingState, setSortingState] = useState<SortingState>([]);
  const rows = useMemo(() => invoiceRows.filter((row) => row.invoice.toLowerCase().includes(query.toLowerCase())), [query]);
  const table = useReactTable({ data: rows, columns: [{ accessorKey: 'invoice', header: 'Invoice' }, { accessorKey: 'status', header: 'Status' }, { accessorKey: 'name', header: 'Customer' }, { accessorKey: 'progress', header: 'Progress' }], state: { sorting: sortingState }, onSortingChange: setSortingState, getCoreRowModel: getCoreRowModel(), getSortedRowModel: getSortedRowModel(), getFilteredRowModel: getFilteredRowModel() });
  return <TableCard title={filter ? 'Filter Table' : 'Sorting Table'}><Table sx={{ width: '100%', minWidth: 760, tableLayout: 'fixed', '& .MuiTableCell-root': { height: ROW_HEIGHT, py: 1.1, px: 1.5 } }}><TableHead><TableRow><TableCell>Invoice</TableCell><TableCell onClick={() => sorting && setSortingState([{ id: 'status', desc: !sortingState[0]?.desc }])} sx={{ cursor: sorting ? 'pointer' : 'default' }}>Status</TableCell><TableCell>Customer</TableCell><TableCell>Progress</TableCell></TableRow>{filter && <TableRow><TableCell><TextField size="small" placeholder="Search..." value={query} onChange={(event) => setQuery(event.target.value)} /></TableCell><TableCell><IconButton size="small"><IconChevronDown size={18} /></IconButton></TableCell><TableCell><TextField size="small" placeholder="Search..." InputProps={{ startAdornment: <InputAdornment position="start"><IconSearch size={15} /></InputAdornment> }} /></TableCell><TableCell><TextField size="small" placeholder="Search..." /></TableCell></TableRow>}</TableHead><TableBody>{table.getRowModel().rows.map((row) => { const item = row.original; return <TableRow hover key={item.id}><TableCell><Typography sx={{ fontSize: '0.875rem', fontWeight: 600 }}>{item.invoice}</Typography></TableCell><TableCell><StatusChip status={item.status} /></TableCell><TableCell><AvatarCell avatar={item.avatar} name={item.name} role={item.role} /></TableCell><TableCell><ProgressCell value={item.progress} /></TableCell></TableRow>; })}</TableBody></Table>{filter && <Footer total={15} />}</TableCard>;
};

const SelectionTable = () => { const [selected, setSelected] = useState<Record<number, boolean>>({}); return <TableCard title="Row Selection Table"><ProjectTable rows={projectRows.slice(0, 5)} selected={selected} onSelect={(id) => setSelected((prev) => ({ ...prev, [id]: !prev[id] }))} /></TableCard>; };
const PaginationTable = () => <TableCard title="Pagination Table"><ProjectTable rows={paginationRows} /><Footer total={17} /></TableCard>;
const VisibilityTable = () => { const [hidden, setHidden] = useState<Record<string, boolean>>({}); const labels = ['imgsrc', 'pname', 'teams', 'status', 'budget']; const keys = ['name', 'project', 'teams', 'status', 'budget']; const allVisible = keys.every((key) => !hidden[key]); return <TableCard title="Column Visibility Table"><Stack direction="row" spacing={2.25} sx={{ px: 2.5, py: 1.1, borderBottom: 1, borderColor: 'divider', flexWrap: 'wrap' }}><Stack direction="row" alignItems="center"><Checkbox size="small" checked={allVisible} onChange={(event) => setHidden(event.target.checked ? {} : Object.fromEntries(keys.map((key) => [key, true])))} /><Typography sx={{ fontSize: '0.75rem' }}>Toggle All</Typography></Stack>{labels.map((label, index) => <Stack direction="row" alignItems="center" key={label}><Checkbox size="small" checked={!hidden[keys[index]]} onChange={() => setHidden((prev) => ({ ...prev, [keys[index]]: !prev[keys[index]] }))} /><Typography sx={{ fontSize: '0.75rem' }}>{label}</Typography></Stack>)}</Stack><ProjectTable rows={projectRows.slice(0, 5)} hidden={hidden} /></TableCard>; };
const DragTable = () => { const [rows, setRows] = useState(projectRows.slice(0, 5)); const moveFirst = () => setRows((prev) => [...prev.slice(1), prev[0]]); return <Stack spacing={2}><TableCard title="Row Drag & Drop Table"><Box onClick={moveFirst}><ProjectTable rows={rows} showDrag /></Box></TableCard><TableCard title="Column drag & drop Table"><ProjectTable rows={rows} /></TableCard></Stack>; };
const EditableTable = () => { const [rows, setRows] = useState(editableRows); return <TableCard title="Editable Table"><ProjectTable rows={rows} editable userHeader="User" onEdit={(id, project) => setRows((prev) => prev.map((row) => row.id === id ? { ...row, project } : row))} /></TableCard>; };
const EmptyTable = () => { const fields = ['imgsrc', 'name', 'post', 'pname', 'teams', 'status', 'budget']; const label = (field: string) => field === 'imgsrc' ? 'Users' : field === 'pname' ? 'Project Name' : field[0].toUpperCase() + field.slice(1); return <TableCard title="Empty Table"><Stack spacing={1.2} sx={{ px: 1.5, pt: 1.5, pb: 1.25 }}><TextField size="small" placeholder="search 0 records..." sx={{ width: 145 }} /><Stack direction="row" spacing={1.5}>{fields.map((field) => <Box key={field} sx={{ flex: 1, minWidth: 0 }}><Typography sx={{ fontSize: '0.75rem', mb: 0.5 }}>{label(field)}</Typography><TextField size="small" placeholder={`Search ${field}`} fullWidth /></Box>)}</Stack></Stack><Box sx={{ height: 190, display: 'grid', placeItems: 'center', borderTop: 1, borderBottom: 1, borderColor: 'divider' }}><ImageSlot id="react-tables.empty.illustration" width={160} height={140} shape="rect" compact /></Box><Table sx={{ width: '100%', tableLayout: 'fixed', '& .MuiTableCell-root': { py: 1.25, px: 1.5 } }}><TableHead><TableRow>{fields.map((field) => <TableCell key={field}>{label(field)}</TableCell>)}</TableRow></TableHead></Table></TableCard>; };
const ExpandingTable = () => { const [expanded, setExpanded] = useState<number | null>(1); return <TableCard title="Expanding Table"><ProjectTable rows={projectRows.slice(0, 5)} showExpand expanded={expanded} onExpand={(id) => setExpanded((current) => current === id ? null : id)} /></TableCard>; };
const StickyTable = () => <TableCard title="Sticky Table"><ProjectTable rows={projectRows.slice(0, 8)} sticky /></TableCard>;

export const ReactTablePage = ({ kind }: { kind: TableKind }) => {
  if (kind === 'dense') return <PageFrame title="Dense Table" kind={kind}><DenseTable /></PageFrame>;
  if (kind === 'filter') return <PageFrame title="Filter Table" kind={kind}><InvoiceTable filter /></PageFrame>;
  if (kind === 'selection') return <PageFrame title="Row Selection Table" kind={kind}><SelectionTable /></PageFrame>;
  if (kind === 'pagination') return <PageFrame title="Pagination Table" kind={kind}><PaginationTable /></PageFrame>;
  if (kind === 'sorting') return <PageFrame title="Sorting Table" kind={kind}><InvoiceTable sorting /></PageFrame>;
  if (kind === 'visibility') return <PageFrame title="Column Visibility Table" kind={kind}><VisibilityTable /></PageFrame>;
  if (kind === 'drag') return <PageFrame title="Drag & Drop Table" kind={kind}><DragTable /></PageFrame>;
  if (kind === 'editable') return <PageFrame title="Editable Table" kind={kind}><EditableTable /></PageFrame>;
  if (kind === 'empty') return <PageFrame title="Empty Table" kind={kind}><EmptyTable /></PageFrame>;
  if (kind === 'expanding') return <PageFrame title="Expanding Table" kind={kind}><ExpandingTable /></PageFrame>;
  return <PageFrame title="Sticky Table" kind="sticky"><StickyTable /></PageFrame>;
};
