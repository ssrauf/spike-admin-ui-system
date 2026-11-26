/**
 * BasicPage — three basic MUI tables shown across screenshots 073–075.
 * ----------------------------------------------------------------------------
 * [measured] the first card uses 24px body padding; sections are separated by
 * 20px vertical space so screenshots 074 and 075 expose later rows on scroll.
 * Customise: replace rows in data/tableData.ts or reorder the three tables.
 */
import { Box, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { BasicUsersTable, AuthorsTable, InvoiceTable, TableCard, TablePageFrame, TeamAvatars, TeamLeadCell, StatusChip, MoreButton } from '../components/TableParts';
import { extraUsers, users } from '../data/tableData';

const BasicPage = () => (
  <TablePageFrame title="Basic Table">
    <TableCard title="Basic Table">
      <Stack spacing={2.5}>
        <BasicUsersTable rows={users} />
        <TableContainer><Table><TableHead><TableRow><TableCell>User</TableCell><TableCell>Project Name</TableCell><TableCell>Users</TableCell><TableCell>Status</TableCell><TableCell /></TableRow></TableHead><TableBody>{extraUsers.map((row, index) => <TableRow hover key={row.name}><TableCell><TeamLeadCell row={row} index={index} /></TableCell><TableCell>{row.project}</TableCell><TableCell><TeamAvatars letters={row.team} /></TableCell><TableCell><StatusChip label={row.status} tone={row.tone} /></TableCell><TableCell><MoreButton /></TableCell></TableRow>)}</TableBody></Table></TableContainer>
        <TableContainer><Table><TableHead><TableRow><TableCell>Customer</TableCell><TableCell>Status</TableCell><TableCell>Email Address</TableCell><TableCell>Teams</TableCell><TableCell /></TableRow></TableHead><TableBody>{extraUsers.map((row, index) => <TableRow hover key={`customer-${row.name}`}><TableCell><Stack direction="row" alignItems="center" spacing={1.5}><Box sx={{ width: 34, height: 34, borderRadius: '50%', bgcolor: ['warning.light', 'info.light', 'success.light'][index % 3] }} /><Box><Typography sx={{ fontSize: 13, fontWeight: 600 }}>{row.name}</Typography><Typography variant="body2">@{row.name.split(' ')[0].toLowerCase()}</Typography></Box></Stack></TableCell><TableCell><StatusChip label={index % 3 === 0 ? 'active' : index % 3 === 1 ? 'offline' : 'active'} tone={index % 3 === 1 ? 'secondary' : 'success'} outlined /></TableCell><TableCell>{index % 2 === 0 ? 'olivia@ui.com' : 'steele@ui.com'}</TableCell><TableCell><Stack direction="row" spacing={0.75}><StatusChip label="Design" tone="info" /><StatusChip label={index % 2 ? 'Operations' : 'Product'} tone={index % 2 ? 'error' : 'secondary'} /></Stack></TableCell><TableCell><MoreButton /></TableCell></TableRow>)}</TableBody></Table></TableContainer>
        <InvoiceTable />
        <AuthorsTable />
      </Stack>
    </TableCard>
  </TablePageFrame>
);

export default BasicPage;
