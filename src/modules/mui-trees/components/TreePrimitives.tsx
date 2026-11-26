/**
 * TreePrimitives — shared rendering for the five SimpleTreeView pages.
 * ----------------------------------------------------------------------------
 * Reference: 105–110.
 * [measured] Tree rows are 24px high with 13px labels; card content starts
 * 24px inside the divider and the code glyph is 16px at the header's right.
 * Customise: change TREE_ROW_HEIGHT or treeSx to tune every specimen together.
 */
import { Box, Button, Stack, Typography, type SxProps, type Theme } from '@mui/material';
import { ParentCard } from '@/components/shared';
import { IconCode } from '@/icons';
import { TreeItem, type TreeItemProps } from '@mui/x-tree-view/TreeItem';
import { simpleTreeData, type TreeNodeData } from '../data/treeData';

export const TREE_ROW_HEIGHT = 24; // [measured] 105–110

export const treeSx: SxProps<Theme> = {
  width: '100%',
  p: 0,
  m: 0,
  listStyle: 'none',
  '& .MuiTreeItem-content': {
    minHeight: TREE_ROW_HEIGHT,
    py: 0,
    borderRadius: 2,
    fontSize: '0.8125rem',
    '&.Mui-focused': { bgcolor: 'action.hover' },
    '&.Mui-selected': {
      bgcolor: 'primary.light',
      '&:hover': { bgcolor: 'primary.light' },
    },
    '&:hover': { bgcolor: 'action.hover' },
  },
  '& .MuiTreeItem-label': {
    py: 0,
    lineHeight: `${TREE_ROW_HEIGHT}px`,
    fontSize: '0.8125rem',
    color: 'text.primary',
  },
  '& .MuiTreeItem-iconContainer': { width: 20, color: 'text.primary' },
  '& .MuiTreeItem-group': { marginInlineStart: 16, paddingInlineStart: 12, borderInlineStart: '0 solid transparent' },
};

export const TreeNodes = ({
  nodes = simpleTreeData,
  labelRenderer,
  itemSx,
}: {
  nodes?: TreeNodeData[];
  labelRenderer?: (node: TreeNodeData) => React.ReactNode;
  itemSx?: TreeItemProps['sx'];
}) => (
  <>
    {nodes.map((node) => (
      <TreeItem key={node.id} itemId={node.id} label={labelRenderer ? labelRenderer(node) : node.label} sx={itemSx}>
        {node.children ? <TreeNodes nodes={node.children} labelRenderer={labelRenderer} itemSx={itemSx} /> : null}
      </TreeItem>
    ))}
  </>
);

export const TreeDemoCard = ({
  title,
  children,
  minHeight = 378,
  action,
}: {
  title: string;
  children: React.ReactNode;
  minHeight?: number;
  action?: React.ReactNode;
}) => (
  <ParentCard
    title={title}
    action={action ?? <IconCode size={16} stroke={1.8} />}
    sx={{ minHeight, overflow: 'hidden' }}
    contentSx={{ pt: 2.5, pb: 3 }}
  >
    {children}
  </ParentCard>
);

export const SoftAction = ({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) => (
  <Button
    size="small"
    onClick={onClick}
    sx={{
      minHeight: 30,
      borderRadius: 6,
      px: 1.5,
      bgcolor: 'primary.light',
      color: 'primary.main',
      '&:hover': { bgcolor: 'primary.light' },
    }}
  >
    {children}
  </Button>
);

export const TreeControlRow = ({ children }: { children: React.ReactNode }) => (
  <Stack direction="row" spacing={2} sx={{ mb: 1.5 }}>
    {children}
  </Stack>
);

export const LastClicked = ({ value }: { value: string }) => (
  <Typography sx={{ mb: 1.5, fontSize: '0.8125rem', color: 'text.primary' }}>
    Last clicked item: {value}
  </Typography>
);

export const PersonLabel = ({ initial, children }: { initial: string; children: React.ReactNode }) => (
  <Stack direction="row" alignItems="center" spacing={1} sx={{ height: TREE_ROW_HEIGHT }}>
    <Box
      component="span"
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 20,
        height: 20,
        borderRadius: '50%',
        bgcolor: 'primary.main',
        color: 'primary.contrastText',
        fontSize: '0.6875rem',
        lineHeight: 1,
      }}
    >
      {initial}
    </Box>
    <Box component="span">{children}</Box>
  </Stack>
);
