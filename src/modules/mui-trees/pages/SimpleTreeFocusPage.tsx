/**
 * SimpleTreeFocusPage — focus trigger specimen.
 * ----------------------------------------------------------------------------
 * Reference: 110 (light).
 * [measured] One demo card is ~419px tall; its 30px soft-primary button is
 * followed by four collapsed 24px tree rows. Customise the focused item state
 * or button label in this page.
 */
import { useState } from 'react';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import SimpleTreePageLayout from '../components/SimpleTreePageLayout';
import { SoftAction, TreeControlRow, TreeDemoCard, TreeNodes, treeSx } from '../components/TreePrimitives';

export default function SimpleTreeFocusPage() {
  const [focusedItem, setFocusedItem] = useState('grid');

  return (
    <SimpleTreePageLayout>
      <TreeDemoCard title="FocusItem Treeview" minHeight={419}>
        <TreeControlRow>
          <SoftAction onClick={() => setFocusedItem('pickers')}>Focus pickers item</SoftAction>
        </TreeControlRow>
        <SimpleTreeView
          aria-label="focus item tree view"
          selectedItems={focusedItem}
          onItemClick={(_, itemId) => setFocusedItem(itemId)}
          sx={treeSx}
        >
          <TreeNodes />
        </SimpleTreeView>
      </TreeDemoCard>
    </SimpleTreePageLayout>
  );
}
