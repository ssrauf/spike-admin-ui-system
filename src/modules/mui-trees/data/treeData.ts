/**
 * Tree data — labels used by every SimpleTreeView specimen.
 * ----------------------------------------------------------------------------
 * Reference: 105–110.
 * [measured] Four root rows and three Data Grid children reproduce the compact
 * 24px tree rows in the captures. Customise labels or nesting in this file.
 */
export interface TreeNodeData {
  id: string;
  label: string;
  children?: TreeNodeData[];
}

export const simpleTreeData: TreeNodeData[] = [
  {
    id: 'grid',
    label: 'Data Grid',
    children: [
      { id: 'grid-basic', label: '@mui/x-data-grid' },
      { id: 'grid-pro', label: '@mui/x-data-grid-pro' },
      { id: 'grid-premium', label: '@mui/x-data-grid-premium' },
    ],
  },
  { id: 'pickers', label: 'Date and Time Pickers' },
  { id: 'charts', label: 'Charts' },
  { id: 'tree-view', label: 'Tree View' },
];

export const peopleTreeData: TreeNodeData[] = [
  { id: 'amelia', label: 'Amelia Hart' },
  {
    id: 'bailey',
    label: 'Bailey Monroe',
    children: [
      { id: 'freddie', label: 'Freddie Reed' },
      { id: 'georgia', label: 'Georgia Johnson' },
    ],
  },
];
