/**
 * <UiParentCard /> and <UiChildCard /> — the two page-section cards used by every Materialm demo page.
 * ----------------------------------------------------------------------------
 * UiParentCard  elevated white card (soft shadow, 24px radius). Header: 16px 24px padding, `h5` title
 *               (18/600), optional `action` on the right. Body: 12px top / 24px bottom / 24px sides.
 *               Used by "Shadow", "Sample Page", "Basic Typography".
 * UiChildCard   outlined card (1px #e0e6eb, no shadow). Header like above + a divider line, body padding 24px.
 *               Used by Alerts, Buttons, Cards and Tables pages.
 *
 *   <UiParentCard title="Shadow" action={<MButton …/>}>…</UiParentCard>
 *   <UiChildCard title="Alert Basic">…</UiChildCard>
 */
import type { ReactNode } from 'react';
import { Box, Card, Divider, Typography, type SxProps, type Theme } from '@mui/material';
import { MM } from '../../theme/tokens';

export interface UiCardProps {
  title: string;
  children: ReactNode;
  sx?: SxProps<Theme>;
}

export function UiParentCard({ title, action, children, sx }: UiCardProps & { action?: ReactNode }) {
  return (
    <Card sx={sx}>
      <Box sx={{ px: '24px', py: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
        <Typography variant="h5" sx={{ lineHeight: 'normal', mb: 0 }}>
          {title}
        </Typography>
        {action}
      </Box>
      <Box sx={{ px: '24px', pt: '12px', pb: '24px', fontSize: 14 }}>{children}</Box>
    </Card>
  );
}

export function UiChildCard({ title, children, sx }: UiCardProps) {
  return (
    <Card variant="outlined" sx={{ boxShadow: 'none', border: `1px solid ${MM.borderColor}`, backgroundColor: '#fff', ...(sx as object) }}>
      <Box sx={{ px: '24px', py: '16px' }}>
        <Typography variant="h5" sx={{ lineHeight: 'normal', mb: 0 }}>
          {title}
        </Typography>
      </Box>
      <Divider sx={{ borderColor: MM.borderColor }} />
      <Box sx={{ p: '24px', fontSize: 14 }}>{children}</Box>
    </Card>
  );
}
