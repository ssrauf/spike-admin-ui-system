/**
 * <EarningReport /> — Materialm's five-row earning reports summary.
 * ----------------------------------------------------------------------------
 * Props: none. Measured specs: 56x40 icon bubbles, 16px row gaps, 1px row
 * dividers, and a small success percentage chip on each row.
 * Usage: render in the dashboard's 8-column desktop grid cell.
 */
import { useState } from 'react';
import { Card, Box, IconButton, Menu, MenuItem, Typography } from '@mui/material';
import { IconDotsVertical, IconEdit, IconPlus, IconTrash } from '@tabler/icons-react';
import { SolarIcon } from '@/icons';
import MChip from '../shared/MChip';
import { EarningReportsData, TABLE_ACTIONS } from '../../data/dashboardData';
import { MM, MM_TINT } from '../../theme/tokens';

const actionIcons = { Add: IconPlus, Edit: IconEdit, Delete: IconTrash } as const;

function ActionMenu() {
  const [anchor, setAnchor] = useState<null | HTMLElement>(null);
  return (
    <>
      <IconButton aria-label="More earning report actions" onClick={(event) => setAnchor(event.currentTarget)} size="small" sx={{ width: 40, height: 40, color: MM.textSecondary }}>
        <IconDotsVertical size={23} stroke={1.5} />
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

export default function EarningReport() {
  return (
    <Card>
      <Box sx={{ p: '24px' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h5">Earning Reports</Typography>
          <ActionMenu />
        </Box>
        <Box sx={{ mt: 1 }}>
          {EarningReportsData.map((item, index) => (
            <Box key={`${item.title}-${index}`} sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, py: 2, borderBottom: index === EarningReportsData.length - 1 ? 'none' : `1px solid ${MM.borderColor}` }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 0 }}>
                <Box sx={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 56, height: 40, borderRadius: '9999px', flexShrink: 0, backgroundColor: MM_TINT[item.color], color: MM[item.color] }}>
                  <SolarIcon icon={item.icon} size={25} />
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography sx={{ fontSize: 14, lineHeight: '21px', fontWeight: 600 }}>{item.title}</Typography>
                  <Typography sx={{ color: MM.textSecondary, fontSize: 12, lineHeight: '18px' }}>{item.subtitle}</Typography>
                </Box>
              </Box>
              <MChip color={item.statuscolor} size="small" icon={<SolarIcon icon="solar:alt-arrow-up-bold" size={12} />}>{item.statustext}</MChip>
            </Box>
          ))}
        </Box>
        <Box sx={{ pt: 3, pb: 0.5, textAlign: 'center' }}>
          <Box component="a" href="#markets" sx={{ color: MM.textPrimary, textDecoration: 'none', fontSize: 16, lineHeight: '19.2px', fontWeight: 500 }}>View more markets</Box>
        </Box>
      </Box>
    </Card>
  );
}
