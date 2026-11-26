/**
 * Notes/calendar fixture data — exact labels and dates visible in screenshots 037–041.
 * ----------------------------------------------------------------------------
 * Reference: 037, 038, 039, 040, 041
 * Customise: edit these arrays to change note copy, event labels, or calendar dates.
 */

export type NoteTone = 'info' | 'error' | 'warning' | 'success';

export interface NoteRecord {
  id: string;
  title: string;
  date: string;
  body: string;
  tone: NoteTone;
}

export const notes: NoteRecord[] = [
  {
    id: 'note-1',
    title: 'Lorem ipsum dolor sit a...',
    date: '04/06/2023',
    body:
      'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
    tone: 'info',
  },
  {
    id: 'note-2',
    title: 'Sed ut perspiciatis und...',
    date: '03/06/2023',
    body: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.',
    tone: 'error',
  },
  {
    id: 'note-3',
    title: 'consectetur, adipisciv...',
    date: '02/06/2023',
    body: 'Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    tone: 'warning',
  },
  {
    id: 'note-4',
    title: 'Lorem ipsum dolor sit a...',
    date: '04/06/2023',
    body: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore.',
    tone: 'success',
  },
];

export interface CalendarEvent {
  id: string;
  title: string;
  tone: 'primary' | 'warning' | 'info' | 'success' | 'error';
}

export const monthEvents: Array<CalendarEvent & { startColumn: number; endColumn: number; row: number }> = [
  { id: 'twice', title: 'Twice event For two Days', tone: 'primary', startColumn: 3, endColumn: 5, row: 1 },
  { id: 'research', title: 'Research of making own Browser', tone: 'primary', startColumn: 5, endColumn: 8, row: 3 },
  { id: 'lunch', title: 'Lunch with Mr.Raw', tone: 'info', startColumn: 1, endColumn: 2, row: 4 },
  { id: 'learn-ionic', title: 'Learn Ionic', tone: 'warning', startColumn: 2, endColumn: 4, row: 4 },
  { id: 'party', title: 'Going For Party of S...', tone: 'info', startColumn: 4, endColumn: 5, row: 4 },
  { id: 'react', title: 'Learn ReactJs', tone: 'success', startColumn: 6, endColumn: 7, row: 4 },
  { id: 'launch', title: 'Launching MaterialA...', tone: 'error', startColumn: 3, endColumn: 4, row: 5 },
];

export const monthWeeks = [
  ['01', '02', '03', '04', '05', '06', '07'],
  ['08', '09', '10', '11', '12', '13', '14'],
  ['15', '16', '17', '18', '19', '20', '21'],
  ['22', '23', '24', '25', '26', '27', '28'],
  ['29', '30', '01', '02', '03', '04', '05'],
];

export const weekDays = ['22 Sun', '23 Mon', '24 Tue', '25 Wed', '26 Thu', '27 Fri', '28 Sat'];
export const timeLabels = [
  '6:00 AM',
  '7:00 AM',
  '8:00 AM',
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
];

export const agendaRows = [
  { date: 'Tue Nov 24', time: '« all day »', event: 'Learn Ionic' },
  { date: 'Wed Nov 25', time: '7:00 pm – 10:30 pm', event: 'Going For Party of Sahs' },
  { date: 'Fri Nov 27', time: '10:30 am – 11:30 am', event: 'Learn ReactJs' },
  { date: 'Tue Dec 01', time: '12:00 pm – 2:00 pm', event: 'Launching MaterialArt Angular' },
];
