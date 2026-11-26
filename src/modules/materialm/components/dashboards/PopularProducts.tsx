/**
 * <PopularProducts /> — Materialm revenue table for the five sample products.
 * ----------------------------------------------------------------------------
 * Props: none. Measured specs: 450px scroll viewport, 60px product images,
 * 24px table gutters, payment progress bars, and compact status chips.
 * Usage: render in the dashboard's 4-column desktop grid cell.
 */
import { useState } from 'react';
import { Card, Box, IconButton, LinearProgress, Menu, MenuItem, Typography } from '@mui/material';
import { IconDotsVertical, IconEdit, IconPlus, IconTrash } from '@tabler/icons-react';
import VTable from '../shared/VTable';
import MChip from '../shared/MChip';
import { ProductTableData, TABLE_ACTIONS } from '../../data/dashboardData';
import { MM } from '../../theme/tokens';

const actionIcons = { Add: IconPlus, Edit: IconEdit, Delete: IconTrash } as const;

function ActionMenu() {
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);
  return (
    <>
      {/* Deliberate deviation: the vendor used grey100 here; textSecondary keeps the dots visible in this React port. */}
      <IconButton aria-label="More product actions" onClick={(event) => setAnchor(event.currentTarget)} size="small" sx={{ width: 30, height: 30, color: MM.textSecondary }}>
        <IconDotsVertical size={20} stroke={1.5} />
      </IconButton>
      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
        {TABLE_ACTIONS.map((action) => {
          const ActionIcon = actionIcons[action];
          return <MenuItem key={action} onClick={() => setAnchor(null)}><ActionIcon size={18} stroke={1.8} />{action}</MenuItem>;
        })}
      </Menu>
    </>
  );
}

export default function PopularProducts() {
  return (
    <Card>
      <Box sx={{ px: '24px', pt: '16px', pb: 1 }}>
        <Typography variant="h5" sx={{ mb: 0.5 }}>Popular Products</Typography>
        <Typography variant="body1" sx={{ color: MM.textSecondary }}>Total 9k Visitors</Typography>
      </Box>
      <VTable variant="revenue" height={450} sx={{ px: '24px' }}>
        <thead>
          <tr><th>Products</th><th>Payment</th><th>Status</th><th aria-label="Actions" /></tr>
        </thead>
        <tbody>
          {ProductTableData.map((product) => (
            <tr key={product.name}>
              <td>
                <Box sx={{ display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
                  <Box component="img" src={product.img} alt="" sx={{ width: 60, height: 60, objectFit: 'cover', borderRadius: '9px', flexShrink: 0 }} />
                  <Typography sx={{ ml: 2, minWidth: 250, maxWidth: 290, fontSize: 14, lineHeight: '21px', fontWeight: 600, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{product.name}</Typography>
                </Box>
              </td>
              <td>
                <Typography variant="h6" sx={{ whiteSpace: 'nowrap', mb: 0.5 }}>{product.payment}<Box component="span" sx={{ color: MM.textSecondary, fontWeight: 400 }}> / 499</Box></Typography>
                <Typography sx={{ color: MM.textSecondary, fontSize: 14, fontWeight: 500, whiteSpace: 'nowrap', mb: 1.5 }}>{product.paymentstatus}</Typography>
                <LinearProgress variant="determinate" value={product.process} sx={{ width: 136, height: 6, borderRadius: 3, backgroundColor: MM.light, '& .MuiLinearProgress-bar': { borderRadius: 3, backgroundColor: MM[product.processcolor] } }} />
              </td>
              <td><MChip color={product.statuscolor} size="x-small">{product.statustext}</MChip></td>
              <td><ActionMenu /></td>
            </tr>
          ))}
        </tbody>
      </VTable>
    </Card>
  );
}
