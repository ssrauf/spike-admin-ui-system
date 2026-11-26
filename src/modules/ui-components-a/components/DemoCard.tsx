/**
 * DemoCard — bordered example panel used throughout the UI Components pages.
 * -----------------------------------------------------------------------------
 * Reference: 111–120 (light)
 * [measured] 24px outer content inset, 56px header row, 1px divider, 12px radius.
 * Customise: pass `sx` for a page-specific grid width; keep the header action
 * as IconCode so every example retains the reference's code affordance.
 */
import { Box, Card, Divider, Stack, Typography, type SxProps, type Theme } from '@mui/material';
import { IconCode } from '@/icons';

interface DemoCardProps {
  title: string;
  children: React.ReactNode;
  sx?: SxProps<Theme>;
  contentSx?: SxProps<Theme>;
}

const DemoCard = ({ title, children, sx, contentSx }: DemoCardProps) => (
  <Card sx={{ overflow: 'hidden', ...sx }}>
    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2.5, py: 1.5, minHeight: 56 }}>
      <Typography variant="h6" sx={{ fontSize: '1rem' }}>{title}</Typography>
      <IconCode size={16} stroke={1.6} />
    </Stack>
    <Divider />
    <Box sx={{ p: 3, ...contentSx }}>{children}</Box>
  </Card>
);

export default DemoCard;
