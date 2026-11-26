/**
 * SimpleTreeItemsPage — basic and item-click SimpleTreeView specimens.
 * ----------------------------------------------------------------------------
 * Reference: 105 (light).
 * [measured] Two white demo cards begin below the SimpleTreeView breadcrumb;
 * the first card is ~378px tall, with 24px tree rows and 16px code glyphs.
 * Customise: the tree labels live in data/treeData.ts; selection behaviour is
 * controlled in the ItemClicksTree state below.
 */
import { useState } from 'react';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import SimpleTreePageLayout from '../components/SimpleTreePageLayout';
import { LastClicked, TreeDemoCard, TreeNodes, treeSx } from '../components/TreePrimitives';

export default function SimpleTreeItemsPage() {
  const [lastClicked, setLastClicked] = useState('grid');

  return (
    <SimpleTreePageLayout>
      <TreeDemoCard title="Basic Treeview">
        <SimpleTreeView aria-label="basic tree view" defaultExpandedItems={['grid']} selectedItems="pickers" sx={treeSx}>
          <TreeNodes />
        </SimpleTreeView>
      </TreeDemoCard>
      <TreeDemoCard title="Itemclicks Treeview">
        <LastClicked value={lastClicked} />
        <SimpleTreeView
          aria-label="item clicks tree view"
          defaultExpandedItems={['grid']}
          selectedItems={lastClicked}
          onItemClick={(_, itemId) => setLastClicked(itemId)}
          sx={treeSx}
        >
          <TreeNodes />
        </SimpleTreeView>
      </TreeDemoCard>
    </SimpleTreePageLayout>
  );
}
