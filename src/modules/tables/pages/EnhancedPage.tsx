/**
 * EnhancedPage — selectable, sortable project table, references 078–079.
 * ----------------------------------------------------------------------------
 * [measured] five visible rows, 5-row pagination footer, and 12px table text;
 * compact padding is the initial 078 state and the capture override toggles it
 * for 079. Customise the rows in data/tableData.ts.
 */
import { useMemo, useState } from 'react';
import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { DenseToggle, FilterHeading, TableCard, TablePageFrame, TeamAvatars, UserAvatar } from '../components/TableParts';
import { users } from '../data/tableData';

const EnhancedPage = () => {
  const [dense, setDense] = useState(true);
  const [ascending, setAscending] = useState(true);
  const sorted = useMemo(() => ascending ? users : [...users].reverse(), [ascending]);
  return <TablePageFrame title="Enhanced Table"><TableCard title="Enhanced Table"><FilterHeading /><TableContainer><Table size={dense ? 'small' : 'medium'}><TableHead><TableRow><TableCell padding="checkbox" /><TableCell><Box component="button" onClick={() => setAscending(!ascending)} sx={{ border: 0, bgcolor: 'transparent', p: 0, font: 'inherit', fontWeight: 600, cursor: 'pointer' }}>Team Lead</Box></TableCell><TableCell>Project Name</TableCell><TableCell>Team</TableCell><TableCell>Status</TableCell><TableCell>Weeks</TableCell><TableCell>Budget</TableCell></TableRow></TableHead><TableBody>{sorted.map((row, index) => <TableRow hover key={row.name}><TableCell padding="checkbox"><input type="checkbox" aria-label={`Select ${row.name}`} /></TableCell><TableCell><BasicUsersTableRowLead row={row} index={index} /></TableCell><TableCell>{row.project}</TableCell><TableCell><TeamAvatars letters={row.team} /></TableCell><TableCell><Typography variant="body2"><Box component="span" sx={{ color: `${row.tone}.main`, mr: 0.5 }}>●</Box>{row.status}</Typography></TableCell><TableCell>{row.weeks}</TableCell><TableCell sx={{ fontWeight: 600 }}>{row.budget}</TableCell></TableRow>)}</TableBody></Table></TableContainer><Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 0.5 }}><Typography variant="body2">Rows per page: &nbsp; 5 ▾ &nbsp;&nbsp;&nbsp; 1–5 of 10 &nbsp; ‹ &nbsp; ›</Typography></Box><DenseToggle checked={dense} onChange={setDense} /></TableCard></TablePageFrame>;
};

const BasicUsersTableRowLead = ({ row, index }: { row: typeof users[number]; index: number }) => <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}><UserAvatar name={row.name} index={index} size={30} /><Box><Typography sx={{ fontSize: 13, fontWeight: 600 }}>{row.name}</Typography><Typography variant="body2">{row.email}</Typography></Box></Box>;

export default EnhancedPage;
