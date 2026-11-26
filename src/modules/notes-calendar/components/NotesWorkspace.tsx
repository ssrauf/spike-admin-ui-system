/**
 * NotesWorkspace — split list/editor surface for the Notes app.
 * ----------------------------------------------------------------------------
 * Reference: 037 (light)
 * [measured] outer card fills the content column; 208px list rail, 1px divider,
 *            30px editor padding, 42px note cards, 14px editor body text.
 * Customise: note fixtures live in data/notesCalendar.ts; rail width and spacing
 *            are the constants below.
 */
import { useMemo, useState } from 'react';
import { Box, Card, Divider, IconButton, InputAdornment, Stack, TextField, Typography } from '@mui/material';
import { SolarIcon } from '@/icons';
import { notes, type NoteRecord, type NoteTone } from '../data/notesCalendar';

const RAIL_WIDTH = 208; // [measured] 037
const NOTE_HEIGHT = 68; // [measured] 037, including internal padding
const toneColor = (tone: NoteTone): string => tone === 'info' ? 'primary.main' : `${tone}.main`;
const toneLight = (tone: NoteTone): string => tone === 'info' ? 'primary.light' : `${tone}.light`;
const swatchColor: Record<NoteTone, string> = {
  warning: '#FDD43F', // [measured] reference yellow note swatch
  info: '#1B97F5', // [measured] reference cyan note swatch
  error: '#FB977D', // [measured] reference coral note swatch
  success: '#4BD08B', // [measured] reference green note swatch
};

const NoteRail = ({ onSelect }: { onSelect: (note: NoteRecord) => void }) => {
  const [query, setQuery] = useState('');
  const filtered = useMemo(() => notes.filter((note) => note.title.toLowerCase().includes(query.toLowerCase())), [query]);

  return (
    <Box sx={{ width: RAIL_WIDTH, flexShrink: 0, p: 1.5, pt: 2.5 }}>
      <TextField
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search Notes"
        size="small"
        fullWidth
        inputProps={{ 'aria-label': 'Search Notes' }}
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <SolarIcon icon="solar:magnifer-linear" size={15} />
            </InputAdornment>
          ),
        }}
        sx={{
          '& .MuiOutlinedInput-root': { height: 36, borderRadius: 5 },
          '& input': { fontSize: 12, py: 0 },
        }}
      />
      <Typography variant="subtitle2" sx={{ fontWeight: 600, mt: 2.75, mb: 1.25, px: 0.75 }}>
        All Notes
      </Typography>
      <Stack spacing={1}>
        {filtered.map((note) => (
          <Box
            key={note.id}
            onClick={() => onSelect(note)}
            role="button"
            tabIndex={0}
            sx={{
              appearance: 'none',
              border: 0,
              textAlign: 'start',
              cursor: 'pointer',
              height: NOTE_HEIGHT,
              width: '100%',
              borderRadius: 2.5,
              px: 1.5,
              py: 1.25,
              bgcolor: toneLight(note.tone),
              color: toneColor(note.tone),
              '&:hover': { filter: 'brightness(.98)' },
            }}
          >
            <Stack direction="row" alignItems="center" justifyContent="space-between" spacing={0.5}>
              <Typography noWrap sx={{ color: 'inherit', fontSize: 13, fontWeight: 500, maxWidth: 150 }}>
                {note.title}
              </Typography>
              <IconButton aria-label={`Delete ${note.title}`} size="small" sx={{ p: 0.2, color: 'text.secondary' }}>
                <SolarIcon icon="solar:trash-bin-minimalistic-line-duotone" size={15} />
              </IconButton>
            </Stack>
            <Typography sx={{ color: 'text.secondary', fontSize: 11, mt: 0.3 }}>{note.date}</Typography>
          </Box>
        ))}
      </Stack>
    </Box>
  );
};

const NoteEditor = ({ note }: { note: NoteRecord }) => {
  const [body, setBody] = useState(note.body);
  const [tone, setTone] = useState<NoteTone>(note.tone);
  const tones: NoteTone[] = ['warning', 'info', 'error', 'success', 'info'];

  return (
    <Box sx={{ flex: 1, minWidth: 0, p: 2.75, pt: 2.5 }}>
      <Typography variant="subtitle2" sx={{ fontWeight: 600, mb: 1.25 }}>
        Edit Note
      </Typography>
      <TextField
        value={body}
        onChange={(event) => setBody(event.target.value)}
        multiline
        minRows={4}
        fullWidth
        inputProps={{ 'aria-label': 'Edit Note' }}
        sx={{
          '& .MuiOutlinedInput-root': { borderRadius: 2.5, alignItems: 'flex-start', p: 2.5 },
          '& textarea': { fontSize: 13, lineHeight: 1.45, p: 0 },
        }}
      />
      <Typography variant="subtitle2" sx={{ fontWeight: 600, mt: 2.25, mb: 1.5 }}>
        Change Note Color
      </Typography>
      <Stack direction="row" spacing={1.25}>
        {tones.map((option, index) => (
          <IconButton
            key={`${option}-${index}`}
            aria-label={`Use ${option} note color`}
            onClick={() => setTone(option)}
            sx={{
              p: 0,
              width: 20,
              height: 20,
              bgcolor: swatchColor[option],
              color: 'common.white',
              '&:hover': { bgcolor: `${option}.dark` },
            }}
          >
            {tone === option && index === 4 ? <SolarIcon icon="solar:check-circle-line-duotone" size={20} /> : null}
          </IconButton>
        ))}
      </Stack>
    </Box>
  );
};

const NotesWorkspace = () => {
  const [selected, setSelected] = useState(notes[0]);
  return (
    <Card sx={{ overflow: 'hidden' }}>
      <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ height: 58, px: 2.5, borderBottom: 1, borderColor: 'divider' }}>
        <IconButton aria-label="Toggle notes list" size="small"><SolarIcon icon="solar:hamburger-menu-line-duotone" size={20} /></IconButton>
        <Box component="button" type="button" onClick={() => setSelected(notes[0])} sx={{ border: 0, borderRadius: 6, bgcolor: 'primary.main', color: 'primary.contrastText', px: 2, py: 0.9, fontFamily: 'inherit', fontSize: 12, cursor: 'pointer' }}>Add Note</Box>
      </Stack>
      <Stack direction="row" sx={{ minHeight: 560 }}>
        <NoteRail onSelect={setSelected} />
        <Divider orientation="vertical" flexItem />
        <NoteEditor key={selected.id} note={selected} />
      </Stack>
    </Card>
  );
};

export default NotesWorkspace;
