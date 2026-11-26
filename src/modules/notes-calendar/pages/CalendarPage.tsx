/**
 * CalendarPage — Calendar app route content.
 * ----------------------------------------------------------------------------
 * Reference: 038 (month), 039 (week), 040 (day), 041 (agenda), light mode.
 * [measured] calendar card begins 20px below the shell header and uses a 24px
 *            inset. The admin shell supplies header/sidebar/customizer chrome.
 * Customise: view fixtures and labels are in data/notesCalendar.ts.
 */
import { PageContainer } from '@/components/shared';
import CalendarWorkspace from '../components/CalendarWorkspace';

const CalendarPage = () => (
  <PageContainer title="Calendar" description="Calendar app">
    <CalendarWorkspace />
  </PageContainer>
);

export default CalendarPage;
