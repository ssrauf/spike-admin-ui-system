/**
 * SimpleTreeCustomizationPage — custom icon and custom label specimens.
 * ----------------------------------------------------------------------------
 * Reference: 109 (light, page partially scrolled in the capture).
 * [measured] Custom expansion glyphs are 12px dark square controls; people
 * labels use 20px primary circles with white initials. Customise icon slots or
 * peopleTreeData without changing the page frame.
 */
import { Box } from '@mui/material';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import SimpleTreePageLayout from '../components/SimpleTreePageLayout';
import { peopleTreeData } from '../data/treeData';
import { PersonLabel, TreeDemoCard, TreeNodes, treeSx } from '../components/TreePrimitives';

const CustomExpandIcon = () => (
  <Box component="span" sx={{ width: 12, height: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'text.primary', color: 'background.paper', fontSize: 11, lineHeight: 1 }}>
    +
  </Box>
);

const CustomCollapseIcon = () => (
  <Box component="span" sx={{ width: 12, height: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'text.primary', color: 'background.paper', fontSize: 11, lineHeight: 1 }}>
    −
  </Box>
);

const CustomEndIcon = () => (
  <Box component="span" sx={{ width: 12, height: 12, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', border: 1, borderColor: 'divider', color: 'text.disabled', fontSize: 10, lineHeight: 1 }}>
    ×
  </Box>
);

export default function SimpleTreeCustomizationPage() {
  return (
    <SimpleTreePageLayout>
      <TreeDemoCard title="CustomIcons Treeview">
        <SimpleTreeView
          aria-label="custom icons tree view"
          defaultExpandedItems={['grid']}
          selectedItems="tree-view"
          slots={{ expandIcon: CustomExpandIcon, collapseIcon: CustomCollapseIcon, endIcon: CustomEndIcon }}
          sx={treeSx}
        >
          <TreeNodes />
        </SimpleTreeView>
      </TreeDemoCard>
      <TreeDemoCard title="CustomTreeItem">
        <SimpleTreeView aria-label="custom tree item" defaultExpandedItems={['bailey']} sx={treeSx}>
          <TreeNodes
            nodes={peopleTreeData}
            labelRenderer={(node) => <PersonLabel initial={node.id === 'amelia' ? 'A' : node.id === 'bailey' ? 'B' : node.id === 'freddie' ? 'F' : 'G'}>{node.label}</PersonLabel>}
          />
        </SimpleTreeView>
      </TreeDemoCard>
    </SimpleTreePageLayout>
  );
}
