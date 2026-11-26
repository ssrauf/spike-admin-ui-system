/**
 * <CardsTwitter /> — cyan Twitter quote card from the vendor demo.
 * ----------------------------------------------------------------------------
 * Preserves the #26c6da surface, Twitter heading, Evan You attribution, avatar,
 * and engagement counts. The remote avatar URL is the same one used by Nuxt.
 *
 * Usage: <CardsTwitter /> inside the page's <UiChildCard /> section.
 */
import { Box, Card, CardActions, Typography } from '@mui/material';
import { IconBrandTwitter, IconHeart, IconShare } from '@tabler/icons-react';

const avatarUrl = 'https://avataaars.io/?avatarStyle=Transparent&topType=ShortHairShortCurly&accessoriesType=Prescription02&hairColor=Black&facialHairType=Blank&clotheType=Hoodie&clotheColor=White&eyeType=Default&eyebrowType=DefaultNatural&mouthType=Default&skinColor=Light';

export function CardsTwitter() {
  return (
    <Card elevation={0} sx={{ maxWidth: 450, borderRadius: '24px', boxShadow: 'none', overflow: 'hidden', backgroundColor: '#26c6da', color: '#fff' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: '12px', px: '24px', pt: '20px' }}>
        <IconBrandTwitter size={28} />
        <Typography sx={{ color: '#fff', fontSize: 18, lineHeight: '25.6px', fontWeight: 600 }}>Twitter</Typography>
      </Box>
      <Typography sx={{ px: '24px', py: '16px', color: '#fff', fontSize: 18, lineHeight: '25.6px', fontWeight: 500 }}>
        &quot;Turns out semicolon-less style is easier and safer in TS because most gotcha edge cases are type invalid as well.&quot;
      </Typography>
      <CardActions sx={{ display: 'flex', alignItems: 'center', width: '100%', p: '8px 16px 20px' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', minWidth: 0, flex: 1 }}>
          <Box sx={{ width: 40, height: 40, mr: '12px', borderRadius: '50%', overflow: 'hidden', backgroundColor: 'rgba(0,0,0,.28)', flexShrink: 0 }}>
            <img src={avatarUrl} alt="Evan You" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography sx={{ color: '#fff', fontSize: 14, lineHeight: '21px', fontWeight: 500 }}>Evan You</Typography>
            <Typography sx={{ color: 'rgba(255,255,255,.72)', fontSize: 12, lineHeight: '18px' }}>Vue Creator</Typography>
          </Box>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: '5px', color: '#fff', whiteSpace: 'nowrap' }}>
          <IconHeart size={18} />
          <Typography component="span" sx={{ color: '#fff', fontSize: 14 }}>256</Typography>
          <Typography component="span" sx={{ color: 'rgba(255,255,255,.8)', fontSize: 14, mx: '2px' }}>·</Typography>
          <IconShare size={18} />
          <Typography component="span" sx={{ color: '#fff', fontSize: 14 }}>45</Typography>
        </Box>
      </CardActions>
    </Card>
  );
}

export default CardsTwitter;
