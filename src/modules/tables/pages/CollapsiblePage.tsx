/**
 * CollapsiblePage — product table and expanded history row, references 076–077.
 * ----------------------------------------------------------------------------
 * [measured] product thumbnails are 72×56px; expanded history is a 3-column
 * inset with a light heading strip. Customise expansion defaults in `openId`.
 */
import { useState } from 'react';
import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { ChevronToggle, ProductImage, StatusChip, TableCard, TablePageFrame } from '../components/TableParts';
import { products } from '../data/tableData';

const CollapsiblePage = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  return <TablePageFrame title="Collapsible Table"><TableCard title="Collapsible"><TableContainer><Table><TableHead><TableRow><TableCell sx={{ width: 60 }} /><TableCell>Product</TableCell><TableCell>Customer</TableCell><TableCell>Inventory</TableCell><TableCell>Price</TableCell><TableCell>Items</TableCell></TableRow></TableHead><TableBody>{products.map((product) => <>
    <TableRow hover key={product.id}>
      <TableCell><ChevronToggle label={product.name} open={openId === product.id} onClick={() => setOpenId(openId === product.id ? null : product.id)} /></TableCell>
      <TableCell><Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}><ProductImage id={product.image} large /><Typography sx={{ fontWeight: 600, fontSize: 13 }}>{product.name}</Typography></Box></TableCell>
      <TableCell sx={{ fontWeight: 600 }}>{product.customer}</TableCell><TableCell><StatusChip label={product.inventory} tone={product.inventory === 'In Stock' ? 'success' : 'error'} /></TableCell><TableCell>{product.price}</TableCell><TableCell>{product.items}</TableCell>
    </TableRow>
    {openId === product.id && <TableRow key={`${product.id}-history`}><TableCell colSpan={6} sx={{ p: 2.5, bgcolor: 'background.default' }}><Box sx={{ bgcolor: 'grey.100', px: 1.5, py: 0.5 }}><Typography sx={{ fontWeight: 600 }}>History</Typography></Box><Table size="small"><TableHead><TableRow><TableCell>Date</TableCell><TableCell>Customer</TableCell><TableCell>Amount</TableCell><TableCell>Total price ($)</TableCell></TableRow></TableHead><TableBody><TableRow><TableCell>2021-02-05</TableCell><TableCell>15202410</TableCell><TableCell>3</TableCell><TableCell sx={{ fontWeight: 600 }}>750</TableCell></TableRow><TableRow><TableCell>2021-02-02</TableCell><TableCell>Anonymous</TableCell><TableCell>1</TableCell><TableCell sx={{ fontWeight: 600 }}>600</TableCell></TableRow></TableBody></Table></TableCell></TableRow>}
  </>)}</TableBody></Table></TableContainer></TableCard></TablePageFrame>;
};

export default CollapsiblePage;
