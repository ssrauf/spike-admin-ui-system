/**
 * <VTable /> — the Materialm / Vuetify `v-table`.
 * ----------------------------------------------------------------------------
 * Props
 *   dark         dark variant (#212121 background, white text)  — Vuetify `theme="dark"`
 *   fixedHeader  keep the header row visible while the body scrolls (needs `height`)
 *   height       CSS height of the scroll area, e.g. 300
 *   variant      'plain' (default) | 'revenue' (dashboard tables: no outer padding rules, row hover tint, no last border)
 *
 * Measured on the original: th 16px/600, 14px 24px padding, row height 56 (header) / 52 (body);
 * body text 14px; 1px row separators rgba(#e0e6eb, .6).
 *
 * Usage:  <VTable><thead><tr><th>Name</th></tr></thead><tbody>…</tbody></VTable>
 */
import type { ReactNode } from 'react';
import { Box, type SxProps, type Theme } from '@mui/material';
import { MM } from '../../theme/tokens';

export interface VTableProps {
  dark?: boolean;
  fixedHeader?: boolean;
  height?: number | string;
  variant?: 'plain' | 'revenue';
  children: ReactNode;
  sx?: SxProps<Theme>;
}

export default function VTable({ dark = false, fixedHeader = false, height, variant = 'plain', children, sx }: VTableProps) {
  const line = `1px solid rgba(224, 230, 235, 0.6)`;
  const revenue = variant === 'revenue';
  return (
    <Box
      sx={{
        width: '100%',
        fontSize: 14,
        backgroundColor: dark ? '#212121' : '#fff',
        color: dark ? '#fff' : 'rgba(0,0,0,.87)',
        ...(sx as object),
      }}
    >
      <Box sx={{ overflow: 'auto', height: height ?? 'auto', width: '100%' }}>
        <Box
          component="table"
          sx={{
            width: '100%',
            minWidth: revenue ? 'max-content' : undefined,
            borderCollapse: 'separate',
            borderSpacing: 0,
            '& th, & td': { padding: '14px 24px', textAlign: 'left', fontSize: 14, lineHeight: '21px' },
            '& th': {
              fontSize: 16,
              fontWeight: 600,
              lineHeight: '19.2px',
              height: 56,
              borderBottom: line,
              backgroundColor: dark ? '#212121' : '#fff',
              ...(fixedHeader ? { position: 'sticky', top: 0, zIndex: 1 } : {}),
            },
            '& tbody td': { height: 52, borderBottom: line },
            '& tbody tr:last-of-type td': revenue ? { borderBottom: 0 } : {},
            '& tbody tr:hover': { backgroundColor: dark ? 'rgba(255,255,255,.08)' : revenue ? 'rgba(239,244,250,.6)' : MM.hoverColor },
            ...(revenue ? { '& th:first-of-type, & td:first-of-type': { paddingLeft: 0 }, '& th:last-of-type, & td:last-of-type': { paddingRight: 0 } } : {}),
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
