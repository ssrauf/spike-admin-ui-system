/**
 * AvatarPage — image, letter, icon, variant, grouped, badge, and size demos.
 * -----------------------------------------------------------------------------
 * Reference: 115
 * [measured] Three-column grid with 24px gaps; compact examples are 126–282px
 * tall. Image faces are ImageSlot entries declared in images.ts.
 */
import { Avatar, Badge, Box, Stack, Typography } from '@mui/material';
import { SolarIcon } from '@/icons';
import { PageContainer, Breadcrumb, ParentCard } from '@/components/shared';
import ImageSlot from '@/components/shared/ImageSlot';
import DemoCard from '../components/DemoCard';
import { avatarSlotIds } from '../data/uiComponentsData';

const avatar = (index: number, size = 32) => <ImageSlot id={avatarSlotIds[index % avatarSlotIds.length]} width={size} height={size} shape="circle" compact />;
const pastel: Array<'primary' | 'secondary' | 'error' | 'warning' | 'success'> = ['primary', 'secondary', 'error', 'warning', 'success'];

const AvatarPage = () => (
  <PageContainer title="Avatar" description="Spike Admin avatar component examples">
    <Breadcrumb title="Avatar" items={[{ to: '/', title: 'Home' }, { title: 'Avatar' }]} />
    <ParentCard title="Avatar" contentSx={{ p: 3 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 2.5 }}>
        <DemoCard title="Image avatars" contentSx={{ minHeight: 76, display: 'flex', justifyContent: 'center', alignItems: 'center' }}><Stack direction="row" spacing={1}>{[0, 1, 2].map((i) => <Box key={i}>{avatar(i, 34)}</Box>)}</Stack></DemoCard>
        <DemoCard title="Letter avatars" contentSx={{ minHeight: 76, display: 'flex', justifyContent: 'center', alignItems: 'center' }}><Stack direction="row" spacing={1}>{['A', 'B', 'C', 'D', 'E'].map((letter, i) => <Avatar key={letter} sx={{ bgcolor: `${pastel[i]}.main` }}>{letter}</Avatar>)}</Stack></DemoCard>
        <DemoCard title="Icon avatars" contentSx={{ minHeight: 76, display: 'flex', justifyContent: 'center', alignItems: 'center' }}><Stack direction="row" spacing={1}>{pastel.map((tone) => <Avatar key={tone} sx={{ bgcolor: `${tone}.main` }}><SolarIcon icon="solar:smile-circle-line-duotone" size={21} /></Avatar>)}</Stack></DemoCard>
        <DemoCard title="Variant" contentSx={{ minHeight: 76, display: 'flex', justifyContent: 'center', alignItems: 'center' }}><Stack direction="row" spacing={1}><Avatar sx={{ bgcolor: 'primary.main' }}><SolarIcon icon="solar:smile-circle-line-duotone" size={21} /></Avatar><Avatar variant="square" sx={{ bgcolor: 'primary.main' }}><SolarIcon icon="solar:smile-circle-line-duotone" size={21} /></Avatar><Avatar sx={{ bgcolor: 'primary.main' }}><SolarIcon icon="solar:smile-circle-line-duotone" size={21} /></Avatar></Stack></DemoCard>
        <DemoCard title="Grouped" contentSx={{ minHeight: 76, display: 'flex', justifyContent: 'center', alignItems: 'center' }}><Stack direction="row" spacing={-1}>{[0, 1, 2].map((i) => <Box key={i}>{avatar(i, 34)}</Box>)}</Stack></DemoCard>
        <DemoCard title="Grouped Size" contentSx={{ minHeight: 76, display: 'flex', justifyContent: 'center', alignItems: 'center' }}><Stack direction="row" spacing={-1}>{[40, 46, 54].map((size, i) => <Box key={size}>{avatar(i, size)}</Box>)}</Stack></DemoCard>
        <DemoCard title="With Badge" contentSx={{ minHeight: 76, display: 'flex', justifyContent: 'center', alignItems: 'center' }}><Stack direction="row" spacing={-1}>{[1, 2, 0, 3].map((i) => <Badge key={i} overlap="circular" variant="dot" color={pastel[i]}>{avatar(i, 38)}</Badge>)}</Stack></DemoCard>
        <DemoCard title="Sizes" sx={{ gridColumn: { md: 'span 2' } }} contentSx={{ minHeight: 76, display: 'flex', justifyContent: 'center', alignItems: 'center' }}><Stack direction="row" spacing={-1}>{[24, 32, 40, 48, 56, 64].map((size, i) => <Box key={size}>{avatar(i, size)}</Box>)}</Stack></DemoCard>
      </Box>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'none' }}>Avatar examples</Typography>
    </ParentCard>
  </PageContainer>
);

export default AvatarPage;
