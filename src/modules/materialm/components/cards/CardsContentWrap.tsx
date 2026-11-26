/**
 * <CardsContentWrap /> — image-backed messages card with a compact timeline.
 * ----------------------------------------------------------------------------
 * Measured structure from the vendor: 12px inner wrap, 200px cover image,
 * transparent dark toolbar, 24px card radius, and three compact timeline rows.
 * Blog image 1 is served from the shared Materialm image prefix.
 *
 * Usage: <CardsContentWrap /> inside the page's <UiChildCard /> section.
 */
import { Box, Card, CardContent, Typography } from '@mui/material';
import { IconDotsVertical, IconMenu2 } from '@tabler/icons-react';
import { MM_IMG } from '../../config';
import { MM } from '../../theme/tokens';

type Message = { from: string; message: string; time: string; color: string };

const messages: Message[] = [
  { from: 'You', message: "Sure, I'll see you later.", time: '10:42am', color: MM.primary },
  { from: 'John Doe', message: 'Yeah, sure. Does 1:00pm work?', time: '10:37am', color: MM.secondary },
  { from: 'You', message: 'Did you still want to grab lunch today?', time: '9:47am', color: MM.success },
];

export function CardsContentWrap() {
  return (
    <Box sx={{ p: '12px' }}>
      <Card elevation={0} sx={{ borderRadius: '24px', boxShadow: 'none', overflow: 'hidden' }}>
        <Box sx={{ position: 'relative', height: 200, color: '#fff' }}>
          <img
            src={`${MM_IMG}/blog/blog-img1.jpg`}
            alt=""
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
          <Box
            sx={{
              position: 'relative',
              zIndex: 1,
              display: 'flex',
              alignItems: 'center',
              height: 56,
              px: '12px',
              backgroundColor: 'rgba(0, 0, 0, 0.08)',
            }}
          >
            <IconMenu2 size={24} />
            <Typography sx={{ ml: '16px', color: '#fff', fontSize: 15, lineHeight: '17.6px' }}>Messages</Typography>
            <IconDotsVertical size={22} style={{ marginLeft: 'auto' }} />
          </Box>
        </Box>
        <CardContent sx={{ p: '24px', '&:last-child': { pb: '24px' } }}>
          <Typography sx={{ mb: '12px', ml: '4px', fontSize: 14, lineHeight: '21px', fontWeight: 700, color: MM.textPrimary }}>Today</Typography>
          <Box component="ol" sx={{ m: 0, p: 0, listStyle: 'none' }}>
            {messages.map((message, index) => (
              <Box component="li" key={message.time} sx={{ position: 'relative', display: 'flex', minHeight: index === messages.length - 1 ? 0 : 70 }}>
                <Box sx={{ position: 'relative', width: 24, flexShrink: 0 }}>
                  <Box sx={{ position: 'absolute', top: 3, left: 6, width: 12, height: 12, borderRadius: '50%', backgroundColor: message.color }} />
                  {index < messages.length - 1 && <Box sx={{ position: 'absolute', top: 15, bottom: 0, left: 11, borderLeft: `1px solid ${MM.borderColor}` }} />}
                </Box>
                <Box sx={{ pb: index === messages.length - 1 ? 0 : '16px' }}>
                  <Typography sx={{ fontSize: 14, lineHeight: '21px', color: MM.textPrimary }}>
                    <Box component="strong" sx={{ fontWeight: 600 }}>{message.from}</Box> @{message.time}
                  </Typography>
                  <Typography sx={{ fontSize: 14, lineHeight: '21px', color: MM.textPrimary }}>{message.message}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
}

export default CardsContentWrap;
