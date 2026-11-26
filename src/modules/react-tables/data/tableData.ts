/**
 * React table demo data copied from screenshots 084–095.
 * ----------------------------------------------------------------------------
 * [measured] rows use 56px regular height, 49px dense height, and the exact
 * names, project labels, statuses, budgets, invoice numbers, and percentages.
 * Customise: edit these typed constants to change all route demonstrations.
 */
export type Status = 'Active' | 'Pending' | 'Completed' | 'Cancel' | 'Paid' | 'Cancelled' | 'Refunded' | 'Offline';
export type AvatarName = 'sunil' | 'andrew' | 'christopher' | 'nirav' | 'micheal' | 'olivia' | 'barbara' | 'isabel' | 'leonard' | 'evelyn' | 'tommy';

export interface ProjectRow {
  id: number;
  avatar: AvatarName;
  name: string;
  role: string;
  project: string;
  teams: string[];
  status: Status;
  budget: string;
  invoice: string;
  progress: number;
  email: string;
}

export const projectRows: ProjectRow[] = [
  { id: 1, avatar: 'sunil', name: 'Sunil Joshi', role: 'Web Designer', project: 'Elite Admin', teams: ['S', 'D'], status: 'Active', budget: '$3.9k', invoice: 'INV-3066', progress: 60, email: 'olivia@ui.com' },
  { id: 2, avatar: 'andrew', name: 'Andrew McDownland', role: 'Project Manager', project: 'Real Homes WP Theme', teams: ['A', 'X', 'N'], status: 'Pending', budget: '$24.5k', invoice: 'INV-3067', progress: 30, email: 'steele@ui.com' },
  { id: 3, avatar: 'christopher', name: 'Christopher Jamil', role: 'Project Manager', project: 'MedicalPro WP Theme', teams: ['X'], status: 'Completed', budget: '$12.8k', invoice: 'INV-3068', progress: 45, email: 'olivia@ui.com' },
  { id: 4, avatar: 'nirav', name: 'Nirav Joshi', role: 'Frontend Engineer', project: 'Hosting Press HTML', teams: ['Y', 'X'], status: 'Active', budget: '$2.4k', invoice: 'INV-3069', progress: 15, email: 'steele@ui.com' },
  { id: 5, avatar: 'micheal', name: 'Micheal Doe', role: 'Content Writer', project: 'Helping Hands WP Theme', teams: ['S'], status: 'Cancel', budget: '$9.3k', invoice: 'INV-3070', progress: 20, email: 'olivia@ui.com' },
  { id: 6, avatar: 'sunil', name: 'Sunil Joshi', role: 'Web Designer', project: 'Elite Admin', teams: ['S', 'D'], status: 'Active', budget: '$3.9k', invoice: 'INV-3071', progress: 65, email: 'steele@ui.com' },
  { id: 7, avatar: 'andrew', name: 'Andrew McDownland', role: 'Project Manager', project: 'Real Homes WP Theme', teams: ['A', 'X', 'N'], status: 'Pending', budget: '$24.5k', invoice: 'INV-3072', progress: 45, email: 'olivia@ui.com' },
  { id: 8, avatar: 'christopher', name: 'Christopher Jamil', role: 'Project Manager', project: 'MedicalPro WP Theme', teams: ['X'], status: 'Refunded', budget: '$12.8k', invoice: 'INV-3073', progress: 54, email: 'steele@ui.com' },
  { id: 9, avatar: 'nirav', name: 'Nirav Joshi', role: 'Frontend Engineer', project: 'Hosting Press HTML', teams: ['Y', 'X'], status: 'Active', budget: '$2.4k', invoice: 'INV-3074', progress: 86, email: 'olivia@ui.com' },
  { id: 10, avatar: 'sunil', name: 'Sunil Joshi', role: 'Web Designer', project: 'Elite Admin', teams: ['S', 'D'], status: 'Paid', budget: '$3.9k', invoice: 'INV-3075', progress: 23, email: 'steele@ui.com' },
  { id: 11, avatar: 'barbara', name: 'Barbara Steele', role: 'Product Designer', project: 'Adminpro admin', teams: ['A', 'X'], status: 'Cancel', budget: '$7.2k', invoice: 'INV-3076', progress: 39, email: 'barbara@ui.com' },
  { id: 12, avatar: 'isabel', name: 'Isabel Vasquez', role: 'Product Designer', project: 'Modernize admin', teams: ['Y', 'X'], status: 'Pending', budget: '$8.7k', invoice: 'INV-3077', progress: 48, email: 'isabel@ui.com' },
  { id: 13, avatar: 'olivia', name: 'Olivia Rhye', role: 'Web Designer', project: 'Xtreme admin', teams: ['S', 'D'], status: 'Active', budget: '$5.4k', invoice: 'INV-3078', progress: 71, email: 'olivia@ui.com' },
  { id: 14, avatar: 'leonard', name: 'Leonard Gordon', role: 'Project Manager', project: 'Monster admin', teams: ['A', 'X'], status: 'Active', budget: '$11.4k', invoice: 'INV-3079', progress: 58, email: 'leonard@ui.com' },
  { id: 15, avatar: 'evelyn', name: 'Evelyn Pope', role: 'Project Manager', project: 'Materialpro admin', teams: ['S', 'D', 'Y'], status: 'Pending', budget: '$9.6k', invoice: 'INV-3080', progress: 33, email: 'evelyn@ui.com' },
  { id: 16, avatar: 'tommy', name: 'Tommy Garza', role: 'Product Designer', project: 'Elegant admin', teams: ['Y', 'X'], status: 'Cancel', budget: '$10.2k', invoice: 'INV-3081', progress: 44, email: 'tommy@ui.com' },
  { id: 17, avatar: 'isabel', name: 'Isabel Vasquez', role: 'Product Designer', project: 'Modernize admin', teams: ['Y', 'X'], status: 'Pending', budget: '$8.7k', invoice: 'INV-3082', progress: 48, email: 'isabel@ui.com' },
];

export const denseRows: ProjectRow[] = [
  { ...projectRows[12], email: 'olivia@ui.com', teams: ['Design', 'Product'] },
  { ...projectRows[10], email: 'steele@ui.com', status: 'Offline', teams: ['Product', 'Operations'] },
  { ...projectRows[13], email: 'olivia@ui.com', teams: ['Finance', 'Customer Success'] },
  { ...projectRows[14], email: 'steele@ui.com', status: 'Offline', teams: ['Operations', 'Design'] },
  { ...projectRows[15], email: 'olivia@ui.com', teams: ['Product'] },
  { ...projectRows[11], email: 'steele@ui.com', teams: ['Customer Success'] },
];

export const paginationRows: ProjectRow[] = [
  { ...projectRows[10], id: 101 },
  { ...projectRows[11], id: 102 },
  { ...projectRows[12], id: 103 },
  { ...projectRows[10], id: 104 },
  { ...projectRows[13], id: 105 },
  { ...projectRows[14], id: 106 },
  { ...projectRows[13], id: 107 },
  { ...projectRows[14], id: 108 },
  { ...projectRows[15], id: 109 },
];

export const editableRows: ProjectRow[] = [
  { ...projectRows[12], id: 201 },
  { ...projectRows[10], id: 202 },
  { ...projectRows[11], id: 203 },
  { ...projectRows[12], id: 204 },
  { ...projectRows[10], id: 205 },
  { ...projectRows[13], id: 206 },
  { ...projectRows[14], id: 207 },
  { ...projectRows[13], id: 208 },
];

export const invoiceRows = projectRows.slice(0, 15).map((row, index) => ({
  ...row,
  status: (index % 4 === 0 ? 'Paid' : index % 4 === 1 ? 'Cancelled' : index % 4 === 2 ? 'Refunded' : 'Paid') as Status,
}));
