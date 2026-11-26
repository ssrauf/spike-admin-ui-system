/**
 * <CardsWeather /> — interactive Florida weather card from the vendor demo.
 * ----------------------------------------------------------------------------
 * Shows the 64°F hurricane alert state, wind/rain summary, and an expandable
 * full report. The report preserves the vendor's seven day tick slider and
 * three-item forecast; state is local to this demo.
 *
 * Usage: <CardsWeather /> inside the page's <UiChildCard /> section.
 */
import { useState } from 'react';
import { Box, Card, CardActions, CardHeader, Collapse, Divider, List, ListItem, ListItemText, Slider, Typography } from '@mui/material';
import { IconAlertCircle, IconCloud, IconCloudRain, IconSun, IconTornado, IconWind } from '@tabler/icons-react';
import { MM } from '../../theme/tokens';

const dayLabels = ['SU', 'MO', 'TU', 'WED', 'TH', 'FR', 'SA'];
const forecast = [
  { day: 'Tuesday', icon: 'sun', temp: '24°/12°' },
  { day: 'Wednesday', icon: 'sun', temp: '22°/14°' },
  { day: 'Thursday', icon: 'cloud', temp: '25°/15°' },
] as const;

export function CardsWeather() {
  const [expanded, setExpanded] = useState(false);
  const [time, setTime] = useState(0);

  return (
    <Card elevation={0} sx={{ borderRadius: '24px', boxShadow: 'none', overflow: 'hidden' }}>
      <CardHeader
        title="Florida"
        subheader={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: '6px', color: MM.textSecondary }}>
            <IconAlertCircle size={18} color={MM.error} />
            <span>Extreme Weather Alert</span>
          </Box>
        }
        sx={{ p: '24px 24px 12px' }}
        titleTypographyProps={{ sx: { fontSize: 18, lineHeight: '25.6px', fontWeight: 600, color: MM.heading } }}
        subheaderTypographyProps={{ component: 'div', sx: { mt: '6px', fontSize: 14, lineHeight: '21px' } }}
      />
      <Box sx={{ display: 'flex', alignItems: 'center', px: '24px', py: '4px' }}>
        <Typography sx={{ width: '50%', fontSize: 30, lineHeight: '36px', fontWeight: 600, color: MM.heading }}>64°F</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', width: '50%' }}><IconTornado size={40} color={MM.error} /></Box>
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', px: '16px', py: '16px' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <IconWind size={20} color={MM.textSecondary} />
          <Typography sx={{ fontSize: 14, lineHeight: '21px', color: MM.textSecondary }}>123 km/h</Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
          <IconCloudRain size={20} color={MM.textSecondary} />
          <Typography sx={{ fontSize: 14, lineHeight: '21px', color: MM.textSecondary }}>48%</Typography>
        </Box>
      </Box>
      <Collapse in={expanded} timeout="auto" unmountOnExit>
        <Box sx={{ px: '24px', pt: '8px' }}>
          <Slider
            value={time}
            min={0}
            max={6}
            step={1}
            marks={dayLabels.map((label, value) => ({ value, label }))}
            onChange={(_, value) => setTime(typeof value === 'number' ? value : value[0])}
            color="primary"
            size="small"
            sx={{
              mt: '8px',
              mb: '26px',
              '& .MuiSlider-markLabel': { fontSize: 10, color: MM.textSecondary },
              '& .MuiSlider-thumb': { width: 10, height: 10 },
            }}
          />
        </Box>
        <List sx={{ px: '16px', py: 0, backgroundColor: 'transparent' }}>
          {forecast.map((item) => (
            <ListItem key={item.day} sx={{ px: '8px', py: '8px' }}>
              <ListItemText primary={item.day} secondary={item.temp} primaryTypographyProps={{ sx: { fontSize: 14, lineHeight: '21px', color: MM.textPrimary } }} secondaryTypographyProps={{ sx: { fontSize: 14, lineHeight: '21px', color: MM.textSecondary } }} />
              {item.icon === 'sun' ? <Box sx={{ color: MM.warning, display: 'flex' }}><IconSun size={22} /></Box> : <Box sx={{ color: MM.textSecondary, display: 'flex' }}><IconCloud size={22} /></Box>}
            </ListItem>
          ))}
        </List>
      </Collapse>
      <Divider />
      <CardActions sx={{ p: '8px 16px' }}>
        <Box
          component="button"
          type="button"
          onClick={() => setExpanded((value) => !value)}
          sx={{ border: 0, background: 'none', cursor: 'pointer', px: '8px', py: '8px', color: MM.primary, fontFamily: 'inherit', fontSize: 14, lineHeight: '21px', textTransform: 'none', '&:hover': { backgroundColor: 'rgba(0,161,255,.06)' } }}
        >
          {expanded ? 'Hide Report' : 'Full Report'}
        </Box>
      </CardActions>
    </Card>
  );
}

export default CardsWeather;
