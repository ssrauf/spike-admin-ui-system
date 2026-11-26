/**
 * SearchPage — product search, filtering, and dense-padding state, references 082–083.
 * ----------------------------------------------------------------------------
 * [measured] search field is 174×30px above a 5-row table; product avatars are
 * 48px circles. Relaxed padding is the initial 082 state; shot 083 toggles it.
 * Customise search behavior in the filtered `searchProducts` memo.
 */
import { useMemo, useState } from 'react';
import { Box, Checkbox, Stack, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Typography } from '@mui/material';
import { DenseToggle, MoreButton, PageFilterIcon, ProductImage, SearchField, TableCard, TablePageFrame } from '../components/TableParts';
import { searchProducts } from '../data/tableData';

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const [dense, setDense] = useState(false);
  const filtered = useMemo(() => searchProducts.filter((item) => item.name.toLowerCase().includes(query.toLowerCase()) || item.category.toLowerCase().includes(query.toLowerCase())), [query]);
  return <TablePageFrame title="Search Table"><Box sx={{ px: 1.5, mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}><SearchField value={query} onChange={setQuery} /><PageFilterIcon /></Box><TableCard title=""><TableContainer><Table size={dense ? 'small' : 'medium'}><TableHead><TableRow><TableCell padding="checkbox"><Checkbox size="small" /></TableCell><TableCell>Products</TableCell><TableCell>Date</TableCell><TableCell>Status</TableCell><TableCell>Price</TableCell><TableCell>Action</TableCell></TableRow></TableHead><TableBody>{filtered.map((product) => <TableRow hover key={product.name}><TableCell padding="checkbox"><Checkbox size="small" /></TableCell><TableCell><Stack direction="row" alignItems="center" spacing={1.25}><ProductImage id={product.image} /><Box><Typography sx={{ fontSize: 13, fontWeight: 600 }}>{product.name}</Typography><Typography variant="body2">{product.category}</Typography></Box></Stack></TableCell><TableCell>{product.date}</TableCell><TableCell><Typography variant="body2"><Box component="span" sx={{ color: `${product.tone}.main`, mr: 0.75 }}>●</Box>{product.status}</Typography></TableCell><TableCell sx={{ fontWeight: 600 }}>{product.price}</TableCell><TableCell><MoreButton /></TableCell></TableRow>)}</TableBody></Table></TableContainer><Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 0.5 }}><Typography variant="body2">Rows per page: &nbsp; 5 ▾ &nbsp;&nbsp;&nbsp; 1–5 of 12 &nbsp; ‹ &nbsp; ›</Typography></Box><DenseToggle checked={dense} onChange={setDense} /></TableCard></TablePageFrame>;
};

export default SearchPage;
