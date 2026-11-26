/**
 * ProfileParts — reusable cards used by the Users v2 tabs.
 * ----------------------------------------------------------------------------
 * Reference: 030–036. [measured] content grid uses 278px left rail and three
 * equal cards on the right. Customise copy/data in data/profileData.ts.
 */
import { Box, Card, IconButton, InputBase, Stack, Typography } from '@mui/material';
import { IconDotsVertical, IconSearch } from '@/icons';
import ImageSlot from '@/components/shared/ImageSlot';

export const SearchBox = ({ placeholder, value, onChange }: { placeholder: string; value?: string; onChange?: (value: string) => void }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', width: 172, height: 32, border: 1, borderColor: 'divider', borderRadius: 3, px: 1.25, bgcolor: 'background.paper' }}>
    <IconSearch size={15} color="currentColor" />
    <InputBase placeholder={placeholder} value={value} onChange={(event) => onChange?.(event.target.value)} sx={{ ml: 1, minWidth: 0, fontSize: 12 }} />
  </Box>
);

export const SectionHeading = ({ title, count, search, searchValue, onSearchChange }: { title: string; count?: string; search?: string; searchValue?: string; onSearchChange?: (value: string) => void }) => (
  <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
    <Stack direction="row" alignItems="center" spacing={1}>
      <Typography variant="h5" sx={{ fontSize: '1.25rem' }}>{title}</Typography>
      {count && <Box sx={{ px: 1, py: 0.25, bgcolor: 'grey.200', color: 'text.secondary', borderRadius: 3, fontSize: 11, fontWeight: 600 }}>{count}</Box>}
    </Stack>
    {search && <SearchBox placeholder={search} value={searchValue} onChange={onSearchChange} />}
  </Stack>
);

export const StatCard = ({ value, label, tone, icon }: { value: string; label: string; tone: 'info' | 'success' | 'error'; icon: React.ReactNode }) => (
  <Card sx={{ minHeight: 78, display: 'flex', alignItems: 'center', p: 2 }}>
    <Box sx={{ width: 42, height: 42, borderRadius: 2, bgcolor: `${tone}.light`, color: `${tone}.main`, display: 'grid', placeItems: 'center', mr: 1.5 }}>{icon}</Box>
    <Box><Typography sx={{ fontWeight: 600, lineHeight: 1.2 }}>{value}</Typography><Typography variant="body2" color="text.secondary">{label}</Typography></Box>
  </Card>
);

export const PersonAvatar = ({ id, size = 40 }: { id: string; size?: number }) => <Box sx={{ width: size, height: size, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}><ImageSlot id={id} width={size} height={size} shape="circle" compact /></Box>;

export const MoreButton = () => <IconButton size="small" aria-label="More options"><IconDotsVertical size={17} /></IconButton>;
