/**
 * CalendarWorkspace — compact calendar surface with month/week/day/agenda views.
 * ----------------------------------------------------------------------------
 * Reference: 038 (month), 039 (week), 040 (day), 041 (agenda), light mode.
 * [measured] 24px card inset, 31px toolbar, 7 equal columns, 1px grid rules,
 *            13px event labels, 12px day/time labels.
 * Customise: event fixtures and labels are in data/notesCalendar.ts; view state
 *            is intentionally local so the toolbar behaves without a backend.
 */
import { useState } from 'react';
import { Box, Button, ButtonGroup, Card, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography } from '@mui/material';
import { SolarIcon } from '@/icons';
import { agendaRows, monthEvents, monthWeeks, timeLabels, weekDays } from '../data/notesCalendar';

type CalendarView = 'month' | 'week' | 'day' | 'agenda';
const views: CalendarView[] = ['month', 'week', 'day', 'agenda'];
const viewLabels: Record<CalendarView, string> = { month: 'Month', week: 'Week', day: 'Day', agenda: 'Agenda' };
const dayHeadings = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const eventColor: Record<string, string> = {
  primary: '#615DFF', // [measured] reference calendar purple event fill
  warning: '#FDD43F', // [measured] reference calendar yellow event fill
  info: '#1B97F5', // [measured] reference calendar blue event fill
  success: '#39B699', // [measured] reference calendar green event fill
  error: '#FC4B6C', // [measured] reference calendar coral event fill
};
const selectedDayColor = '#E7F1FB'; // [measured] reference selected-day fill

const CalendarToolbar = ({ view, setView }: { view: CalendarView; setView: (next: CalendarView) => void }) => {
  const title = view === 'month' ? 'November 2026' : view === 'week' ? 'November 22 – 28' : view === 'day' ? 'Tuesday Nov 24' : '11/24/2026 – 12/24/2026';
  return (
    <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ height: 32, mb: 1.25 }}>
      <ButtonGroup size="small" variant="outlined" sx={{ '& .MuiButton-root': { minWidth: 0, px: 1.5, py: 0.5, fontSize: 12, color: 'text.primary', borderColor: 'divider' } }}>
        <Button onClick={() => setView('month')}>Today</Button>
        <Button aria-label="Previous period"><SolarIcon icon="solar:alt-arrow-left-line-duotone" size={14} /></Button>
        <Button aria-label="Next period"><SolarIcon icon="solar:alt-arrow-right-line-duotone" size={14} /></Button>
      </ButtonGroup>
      <Typography sx={{ fontSize: 14, fontWeight: 500 }}>{title}</Typography>
      <ButtonGroup size="small" variant="outlined" sx={{ '& .MuiButton-root': { minWidth: 0, px: 1.5, py: 0.5, fontSize: 12, color: 'text.primary', borderColor: 'divider' }, '& .active': { bgcolor: 'action.hover' } }}>
        {views.map((item) => <Button key={item} aria-label={viewLabels[item]} className={view === item ? 'active' : ''} onClick={() => setView(item)}>{viewLabels[item]}</Button>)}
      </ButtonGroup>
    </Stack>
  );
};

const EventPill = ({ title, tone }: { title: string; tone: string }) => (
  <Box sx={{ height: 25, borderRadius: 0.8, px: 0.75, display: 'flex', alignItems: 'center', bgcolor: eventColor[tone], color: '#FFFFFF', overflow: 'hidden', whiteSpace: 'nowrap' }}>
    <Typography noWrap sx={{ color: 'inherit', fontSize: 12 }}>{title}</Typography>
  </Box>
);

const MonthView = () => {
  return (
    <Box sx={{ border: 1, borderColor: 'divider', display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gridTemplateRows: '30px repeat(5, 1fr)', height: 560 }}>
      {dayHeadings.map((heading) => <Box key={heading} sx={{ borderRight: 1, borderBottom: 1, borderColor: 'divider', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600 }}>{heading}</Box>)}
      {monthWeeks.flatMap((week, weekIndex) => week.map((day, dayIndex) => {
        const event = monthEvents.find((candidate) => candidate.row === weekIndex + 1 && candidate.startColumn === dayIndex + 1);
        const selected = weekIndex === 3 && dayIndex === 2;
        return (
            <Box key={`${weekIndex}-${dayIndex}`} sx={{ position: 'relative', borderRight: 1, borderBottom: 1, borderColor: 'divider', bgcolor: selected ? selectedDayColor : 'background.paper', minWidth: 0 }}>
            <Typography sx={{ position: 'absolute', top: 5, right: 6, color: weekIndex === 4 ? 'text.disabled' : 'text.secondary', fontSize: 12 }}>{day}</Typography>
            {event && <Box sx={{ position: 'absolute', top: 31, left: 2, right: event.endColumn > event.startColumn ? -((event.endColumn - event.startColumn - 1) * 100) : 2, zIndex: 2 }}><EventPill title={event.title} tone={event.tone} /></Box>}
          </Box>
        );
      }))}
    </Box>
  );
};

const WeekView = ({ dayOnly = false }: { dayOnly?: boolean }) => {
  const columns = dayOnly ? ['24 Tue'] : weekDays;
  return (
    <Box sx={{ border: 1, borderColor: 'divider', height: 560, overflow: 'hidden' }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: `60px repeat(${columns.length}, minmax(0, 1fr))`, height: 37, borderBottom: 1, borderColor: 'divider' }}>
        <Box />
        {columns.map((heading) => <Box key={heading} sx={{ borderLeft: 1, borderColor: 'divider', textAlign: 'center', pt: 0.8, fontSize: 12 }}>{heading}</Box>)}
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: `60px repeat(${columns.length}, minmax(0, 1fr))`, height: 523, position: 'relative' }}>
        <Box sx={{ borderRight: 1, borderColor: 'divider' }}>{timeLabels.map((label) => <Box key={label} sx={{ height: 45, borderBottom: 1, borderColor: 'divider', px: 1, pt: 0.5, fontSize: 12, color: 'text.secondary' }}>{label}</Box>)}</Box>
        {columns.map((heading, index) => <Box key={heading} sx={{ position: 'relative', borderRight: 1, borderColor: 'divider', bgcolor: (!dayOnly && index === 2) || dayOnly ? selectedDayColor : 'transparent' }}>{timeLabels.map((label) => <Box key={label} sx={{ height: 45, borderBottom: 1, borderColor: 'divider' }} />)}{!dayOnly && index === 5 && <Box sx={{ position: 'absolute', left: 1, right: 1, top: 4.5 * 45 + 1 }}><EventPill title="10:30 AM – 11:30 AM  Learn ReactJs" tone="success" /></Box>}{!dayOnly && index === 0 && <Box sx={{ position: 'absolute', left: 1, right: 1, top: 0 }}><EventPill title="Lunch with Mr.Raw" tone="info" /></Box>}{!dayOnly && index === 1 && <Box sx={{ position: 'absolute', left: 1, right: 1, top: 0 }}><EventPill title="Learn Ionic" tone="warning" /></Box>}{dayOnly && index === 0 && <Box sx={{ position: 'absolute', left: 1, right: 1, top: 0 }}><EventPill title="Learn Ionic" tone="warning" /></Box>}</Box>)}
      </Box>
    </Box>
  );
};

const AgendaView = () => (
  <Box sx={{ border: 1, borderColor: 'divider', minHeight: 145 }}>
    <Table size="small" aria-label="Calendar agenda">
      <TableHead><TableRow><TableCell sx={{ width: '10%' }}>Date</TableCell><TableCell sx={{ width: '17%' }}>Time</TableCell><TableCell>Event</TableCell></TableRow></TableHead>
      <TableBody>{agendaRows.map((row) => <TableRow key={`${row.date}-${row.event}`}><TableCell>{row.date}</TableCell><TableCell>{row.time}</TableCell><TableCell>{row.event}</TableCell></TableRow>)}</TableBody>
    </Table>
  </Box>
);

const CalendarWorkspace = () => {
  const [view, setView] = useState<CalendarView>('month');
  return (
    <Card sx={{ p: 3, minHeight: 650 }}>
      <CalendarToolbar view={view} setView={setView} />
      {view === 'month' && <MonthView />}
      {view === 'week' && <WeekView />}
      {view === 'day' && <WeekView dayOnly />}
      {view === 'agenda' && <AgendaView />}
    </Card>
  );
};

export default CalendarWorkspace;
