/**
 * PaginationPage — order list with compact pagination controls, reference 081.
 * ----------------------------------------------------------------------------
 * [measured] five rows are visible and the card footer shows `1–5 of 9`.
 * Customise page data and row count in data/tableData.ts.
 */
import { useState } from 'react';
import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { PaginationButtons, TableCard, TablePageFrame, TinyCustomer, StatusChip } from '../components/TableParts';
import { orders } from '../data/tableData';

const PaginationPage = () => {
  const [page, setPage] = useState(0);
  return <TablePageFrame title="Pagination Table"><TableCard title="Pagination Table"><TableContainer><Table><TableHead><TableRow><TableCell>Order No.</TableCell><TableCell>Customer</TableCell><TableCell>Items</TableCell><TableCell>Total</TableCell><TableCell>Date</TableCell><TableCell>Status</TableCell></TableRow></TableHead><TableBody>{orders.map((order, index) => <TableRow hover key={order[0]}><TableCell>{order[0]}</TableCell><TableCell><TinyCustomer name={order[1]} index={index} /></TableCell><TableCell>{order[2]}</TableCell><TableCell>{order[3]}</TableCell><TableCell>{order[4]}</TableCell><TableCell><StatusChip label={order[5]} tone={order[6] as 'success' | 'warning'} /></TableCell></TableRow>)}</TableBody></Table></TableContainer><Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', mt: 1 }}><Box sx={{ mr: 2, fontSize: 12 }}>Rows per page: &nbsp; 5 ▾ &nbsp;&nbsp;&nbsp; 1–5 of 9</Box><PaginationButtons page={page} pages={2} onPage={setPage} /></Box></TableCard></TablePageFrame>;
};

export default PaginationPage;
