/**
 * SimpleTreeExpansionPage — expansion control specimens.
 * ----------------------------------------------------------------------------
 * Reference: 107 (initial), 108 (scrolled after expanding Data Grid).
 * [measured] The first demo is ~418px tall because its Collapse all button sits
 * above the tree; the second uses two 30px soft-primary controls. Customise
 * expansion defaults and labels in the local expandedItems state.
 */
import { useState } from 'react';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import SimpleTreePageLayout from '../components/SimpleTreePageLayout';
import { SoftAction, TreeControlRow, TreeDemoCard, TreeNodes, treeSx } from '../components/TreePrimitives';

export default function SimpleTreeExpansionPage() {
  const [allExpanded, setAllExpanded] = useState<string[]>(['grid']);
  const [gridExpanded, setGridExpanded] = useState<string[]>([]);

  return (
    <SimpleTreePageLayout>
      <TreeDemoCard title="Expansion Treeview" minHeight={418}>
        <TreeControlRow>
          <SoftAction onClick={() => setAllExpanded([])}>Collapse all</SoftAction>
        </TreeControlRow>
        <SimpleTreeView
          aria-label="expansion tree view"
          expandedItems={allExpanded}
          onExpandedItemsChange={(_, itemIds) => setAllExpanded(itemIds)}
          sx={treeSx}
        >
          <TreeNodes />
        </SimpleTreeView>
      </TreeDemoCard>
      <TreeDemoCard title="SetItemExpansion" minHeight={378}>
        <TreeControlRow>
          <SoftAction onClick={() => setGridExpanded(['grid'])}>Expand Data Grid</SoftAction>
          <SoftAction onClick={() => setGridExpanded([])}>Collapse Data Grid</SoftAction>
        </TreeControlRow>
        <SimpleTreeView
          aria-label="set item expansion tree view"
          expandedItems={gridExpanded}
          onExpandedItemsChange={(_, itemIds) => setGridExpanded(itemIds)}
          sx={treeSx}
        >
          <TreeNodes />
        </SimpleTreeView>
      </TreeDemoCard>
    </SimpleTreePageLayout>
  );
}
