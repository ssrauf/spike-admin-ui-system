/**
 * SimpleTreeSelectionPage — multiselect and checkbox-selection specimens.
 * ----------------------------------------------------------------------------
 * Reference: 106 (light).
 * [measured] The first card is ~379px tall and the second begins 20px below;
 * the selected Data Grid row uses the primary-light tint and checkbox rows keep
 * the compact 24px rhythm. Customise selection state in each local hook.
 */
import { useState } from 'react';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import SimpleTreePageLayout from '../components/SimpleTreePageLayout';
import { TreeDemoCard, TreeNodes, treeSx } from '../components/TreePrimitives';

export default function SimpleTreeSelectionPage() {
  const [selectedItems, setSelectedItems] = useState<string[]>(['grid']);
  const [checkedItems, setCheckedItems] = useState<string[]>([]);

  return (
    <SimpleTreePageLayout>
      <TreeDemoCard title="MultiSelect Treeview">
        <SimpleTreeView
          aria-label="multi select tree view"
          defaultExpandedItems={['grid']}
          multiSelect
          selectedItems={selectedItems}
          onSelectedItemsChange={(_, itemIds) => setSelectedItems(itemIds)}
          sx={treeSx}
        >
          <TreeNodes />
        </SimpleTreeView>
      </TreeDemoCard>
      <TreeDemoCard title="CheckboxSelection">
        <SimpleTreeView
          aria-label="checkbox selection tree view"
          defaultExpandedItems={['grid']}
          checkboxSelection
          multiSelect
          selectedItems={checkedItems}
          onSelectedItemsChange={(_, itemIds) => setCheckedItems(itemIds)}
          sx={treeSx}
        >
          <TreeNodes />
        </SimpleTreeView>
      </TreeDemoCard>
    </SimpleTreePageLayout>
  );
}
