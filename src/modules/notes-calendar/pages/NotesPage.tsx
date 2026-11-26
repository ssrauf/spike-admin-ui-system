/**
 * NotesPage — Notes app route content.
 * ----------------------------------------------------------------------------
 * Reference: 037 (light)
 * [measured] title card 66px high with 24px horizontal inset; 24px gap before
 *            notes workspace. The admin shell (header/sidebar) is shared.
 * Customise: edit title/breadcrumb text here; edit note data in data/notesCalendar.ts.
 */
import { Card, Stack, Typography } from '@mui/material';
import { PageContainer } from '@/components/shared';
import NotesWorkspace from '../components/NotesWorkspace';

const NotesPage = () => (
  <PageContainer title="Note app" description="Notes app">
    <Stack spacing={3}>
      <Card sx={{ px: 2.5, py: 2.25, minHeight: 72 }}>
        <Stack direction="row" alignItems="center" justifyContent="space-between">
          <Typography variant="h5" sx={{ fontSize: 18 }}>Note app</Typography>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <Typography sx={{ fontSize: 12 }}>Home</Typography>
            <Typography sx={{ fontSize: 12, color: 'text.secondary' }}>•</Typography>
            <Typography sx={{ fontSize: 12 }}>Notes</Typography>
          </Stack>
        </Stack>
      </Card>
      <NotesWorkspace />
    </Stack>
  </PageContainer>
);

export default NotesPage;
