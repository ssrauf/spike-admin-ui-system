/**
 * FormElementsShowcase — reusable page content for the seven form demos.
 * -----------------------------------------------------------------------------
 * Reference: 056–063 (light). [measured] admin content cards use 24px internal
 * gutters, 20px grid gaps, 48px card headers, and 2/3-column responsive grids.
 * Customise: add a variant to `ShowcaseKind` and keep its demo data in data/.
 */
import { useState } from 'react';
import {
  Autocomplete,
  Box,
  Button,
  ButtonGroup,
  Chip,
  FormControlLabel,
  MenuItem,
  RadioGroup,
  Slider,
  Stack,
  Switch,
  TextField,
  Typography,
} from '@mui/material';
import { IconHeart, IconSend, IconTrash, IconVolume } from '@/icons';
import { Breadcrumb, ChildCard, PageContainer, ParentCard } from '@/components/shared';
import { CustomCheckbox, CustomRadio, CustomSwitch } from '@/components/forms/theme-elements';
import { autocompleteCountries, autocompleteMovies, buttonLabels, dateValues } from '../data/formExamples';

type ShowcaseKind = 'autocomplete' | 'button' | 'checkbox' | 'radio' | 'date-time' | 'slider' | 'switch';
type PaletteColor = 'primary' | 'secondary' | 'success' | 'warning' | 'error';

const paletteColors: PaletteColor[] = ['primary', 'secondary', 'success', 'warning', 'error'];
const contentGrid = {
  display: 'grid',
  gap: 2.5,
  gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
} as const;
const threeColumnGrid = {
  ...contentGrid,
  gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' },
} as const;

interface DemoCardProps {
  title: string;
  children: React.ReactNode;
  minHeight?: number;
  sx?: Record<string, unknown>;
}

const DemoCard = ({ title, children, minHeight = 124, sx }: DemoCardProps) => (
  <ChildCard
    title={title}
    action={<Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, letterSpacing: '-1px' }}>{' </>'}</Typography>}
    sx={{ minHeight, ...sx }}
  >
    <Box sx={{ minHeight: minHeight - 49, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>{children}</Box>
  </ChildCard>
);

const SelectField = ({ value, label, options }: { value: string; label?: string; options: string[] }) => (
  <TextField
    select
    fullWidth
    size="small"
    value={value}
    label={label}
    onChange={() => undefined}
    sx={{ '& .MuiInputBase-root': { borderRadius: 2 } }}
  >
    {options.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}
  </TextField>
);

const CodePage = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <PageContainer title={title} description={`${title} form elements`}>
    <Breadcrumb title={title} items={[{ title: 'Home', to: '/' }, { title }]} />
    {children}
  </PageContainer>
);

const AutocompletePage = () => {
  const [movie, setMovie] = useState<string | null>(null);
  const [country, setCountry] = useState<string | null>(null);
  const [multiple, setMultiple] = useState<string[]>(['Inception', 'Favorites']);
  return (
    <CodePage title="AutoComplete">
      <ParentCard title="Autocomplete" contentSx={threeColumnGrid}>
        <DemoCard title="Combo Box">
          <Autocomplete options={autocompleteMovies} value={movie} onChange={(_, value) => setMovie(value)} fullWidth size="small" renderInput={(params) => <TextField {...params} placeholder="Select movie" />} />
        </DemoCard>
        <DemoCard title="Country Select">
          <Autocomplete options={autocompleteCountries} value={country} onChange={(_, value) => setCountry(value)} fullWidth size="small" renderInput={(params) => <TextField {...params} placeholder="Choose a country" />} />
        </DemoCard>
        <DemoCard title="Controlled State" sx={{ alignItems: 'stretch' }}>
          <Stack spacing={0.5} width="100%">
            <SelectField value="Option 1" options={['Option 1', 'Option 2']} />
            <Typography variant="caption" color="text.primary">value: 'Option 1'</Typography>
            <Typography variant="caption" color="text.primary">inputValue: 'Option 1'</Typography>
          </Stack>
        </DemoCard>
        <DemoCard title="Free Solo" minHeight={192}>
          <Stack spacing={1.5} width="100%">
            <TextField size="small" fullWidth value="FreeSolo" onChange={() => undefined} />
            <TextField size="small" fullWidth placeholder="Search input" />
          </Stack>
        </DemoCard>
        <DemoCard title="Multiple Values">
          <Autocomplete multiple options={autocompleteMovies} value={multiple} onChange={(_, value) => setMultiple(value)} fullWidth size="small" renderTags={(values, getTagProps) => values.map((value, index) => <Chip label={value} size="small" {...getTagProps({ index })} key={value} />)} renderInput={(params) => <TextField {...params} />} />
        </DemoCard>
        <DemoCard title="Checkboxes">
          <SelectField value="Favorites" options={['Favorites', 'Inception']} />
        </DemoCard>
        <DemoCard title="Sizes">
          <SelectField value="Size Medium" options={['Size Small', 'Size Medium', 'Size Large']} />
        </DemoCard>
      </ParentCard>
    </CodePage>
  );
};

const SolidButtons = ({ disabled = false }: { disabled?: boolean }) => (
  <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center" useFlexGap>
    <Button variant="contained" disabled={disabled}>Primary</Button>
    <Button variant="contained" color="secondary" disabled={disabled}>Secondary</Button>
    <Button variant="contained" disabled>Disabled</Button>
    <Button variant="contained" color="info" disabled={disabled}>Link</Button>
  </Stack>
);

const ColorButtons = ({ outlined = false }: { outlined?: boolean }) => (
  <Stack direction="row" spacing={1} flexWrap="wrap" justifyContent="center" useFlexGap>
    <Button variant={outlined ? 'outlined' : 'contained'}>Primary</Button>
    <Button variant={outlined ? 'outlined' : 'contained'} color="secondary">Secondary</Button>
    <Button variant={outlined ? 'outlined' : 'contained'} color="error">{outlined ? 'Error' : 'Error'}</Button>
    <Button variant={outlined ? 'outlined' : 'contained'} color="warning">Warning</Button>
    <Button variant={outlined ? 'outlined' : 'contained'} color="success">Success</Button>
  </Stack>
);

const ButtonPage = () => {
  const [loading, setLoading] = useState(false);
  return (
    <CodePage title="Button">
      <ParentCard title="Buttons" contentSx={contentGrid}>
        <DemoCard title="Default"><SolidButtons /></DemoCard>
        <DemoCard title="Colors"><ColorButtons /></DemoCard>
        <DemoCard title="Loading Buttons">
          <Stack direction="row" spacing={1}>
            <Button variant="contained" disabled={loading} onClick={() => setLoading(true)}>{loading ? 'Loading...' : 'Loading...'}</Button>
            <Button variant="contained" disabled>{'◌'}</Button>
          </Stack>
        </DemoCard>
        <DemoCard title="Sizes">
          <Stack direction="row" spacing={1} alignItems="center"><Button size="small" variant="contained">Small</Button><Button variant="contained">Medium</Button><Button size="large" variant="contained">Large</Button></Stack>
        </DemoCard>
        <DemoCard title="Outlined"><ColorButtons outlined /></DemoCard>
        <DemoCard title="Outlined Icon">
          <Stack direction="row" spacing={1}><Button variant="outlined" color="error" startIcon={<IconTrash size={15} />}>Left Icon</Button><Button variant="outlined" color="secondary" endIcon={<IconSend size={15} />}>Right Icon</Button></Stack>
        </DemoCard>
        <DemoCard title="Outline Size"><Stack direction="row" spacing={1}><Button variant="outlined" size="small">Small</Button><Button variant="outlined">Medium</Button><Button variant="outlined" size="large">Large</Button></Stack></DemoCard>
        <DemoCard title="Text"><Stack direction="row" spacing={1}><Button variant="text">Primary</Button><Button variant="text" color="secondary">Secondary</Button><Button variant="text" disabled>Disabled</Button><Button variant="text" color="info">Link</Button></Stack></DemoCard>
      </ParentCard>
      <Box sx={{ mt: 2.5 }}>
        <ParentCard title="Icon Buttons" contentSx={contentGrid}>
          <DemoCard title="Default"><Stack direction="row" spacing={1}><Button variant="contained" sx={{ minWidth: 46, borderRadius: '50%', p: 1.3 }}>➤</Button><Button variant="contained" color="secondary" sx={{ minWidth: 46, borderRadius: '50%', p: 1.3 }}>➤</Button><Button variant="contained" color="warning" sx={{ minWidth: 46, borderRadius: '50%', p: 1.3 }}>➤</Button><Button variant="contained" color="error" sx={{ minWidth: 46, borderRadius: '50%', p: 1.3 }}>➤</Button><Button variant="contained" color="success" sx={{ minWidth: 46, borderRadius: '50%', p: 1.3 }}>➤</Button></Stack></DemoCard>
          <DemoCard title="Colors"><Stack direction="row" spacing={1}><Button variant="contained" sx={{ minWidth: 38, borderRadius: '50%', p: 1 }}>♧</Button><Button variant="contained" color="secondary" sx={{ minWidth: 38, borderRadius: '50%', p: 1 }}>♧</Button><Button variant="contained" color="warning" sx={{ minWidth: 38, borderRadius: '50%', p: 1 }}>♧</Button></Stack></DemoCard>
        </ParentCard>
      </Box>
      <Box sx={{ mt: 2.5 }}>
        <ParentCard title="Button Group" contentSx={contentGrid}>
          <DemoCard title="Default" minHeight={194}><Stack spacing={1}><ButtonGroup variant="outlined">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup><ButtonGroup variant="contained">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup><ButtonGroup variant="text">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup></Stack></DemoCard>
          <DemoCard title="Sizes" minHeight={194}><Stack spacing={1}><ButtonGroup size="small" variant="outlined">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup><ButtonGroup variant="outlined">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup><ButtonGroup size="large" variant="outlined">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup></Stack></DemoCard>
          <DemoCard title="Verical" minHeight={194}><Stack direction="row" spacing={1}><ButtonGroup orientation="vertical" variant="contained">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup><ButtonGroup orientation="vertical" variant="outlined">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup><ButtonGroup orientation="vertical" variant="text">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup></Stack></DemoCard>
          <DemoCard title="Text" minHeight={194}><Stack spacing={1}><ButtonGroup variant="text" color="info">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup><ButtonGroup variant="text" color="secondary">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup><ButtonGroup variant="text" color="error">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup></Stack></DemoCard>
          <DemoCard title="Color" minHeight={130}><Stack direction="row" spacing={1}><ButtonGroup variant="contained">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup><ButtonGroup variant="contained" color="secondary">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup><ButtonGroup variant="contained" color="error">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup><ButtonGroup variant="contained" color="success">{buttonLabels.map((label) => <Button key={label}>{label}</Button>)}</ButtonGroup></Stack></DemoCard>
        </ParentCard>
      </Box>
    </CodePage>
  );
};

const CheckboxSet = ({ colors = false }: { colors?: boolean }) => (
  <Stack direction="row" spacing={0.75} flexWrap="wrap" justifyContent="center" useFlexGap>
    {(colors ? paletteColors : ['primary', 'secondary', 'primary'] as PaletteColor[]).map((color, index) => <CustomCheckbox key={`${color}-${index}`} color={color} checked={index === 0 || colors} onChange={() => undefined} indeterminate={!colors && index === 2} />)}
  </Stack>
);

const CheckboxPage = () => (
  <CodePage title="Checkbox">
    <ParentCard title="Checkbox" contentSx={contentGrid}>
      <DemoCard title="Custom" minHeight={154}><CheckboxSet /></DemoCard>
      <DemoCard title="Colors" minHeight={154}><Stack direction="row" flexWrap="wrap" justifyContent="center" useFlexGap spacing={0.5}>{paletteColors.map((color) => <FormControlLabel key={color} label={color[0].toUpperCase() + color.slice(1)} control={<CustomCheckbox color={color} checked onChange={() => undefined} />} />)}</Stack></DemoCard>
      <DemoCard title="Default" minHeight={128}><CheckboxSet /></DemoCard>
      <DemoCard title="Default with Colors" minHeight={128}><CheckboxSet colors /></DemoCard>
      <DemoCard title="Sizes & Custom Icon" minHeight={142}><Stack direction="row" spacing={1}><FormControlLabel label="Normal Size" control={<CustomCheckbox checked onChange={() => undefined} />} /><FormControlLabel label="Small size" control={<CustomCheckbox size="small" onChange={() => undefined} />} /><FormControlLabel label="Heart" control={<CustomCheckbox icon={<IconHeart size={20} />} checkedIcon={<IconHeart size={20} fill="currentColor" />} onChange={() => undefined} />} /></Stack></DemoCard>
      <DemoCard title="Position" minHeight={142}><Stack direction="row" spacing={1.5} flexWrap="wrap" justifyContent="center"><FormControlLabel label="Top" labelPlacement="top" control={<CustomCheckbox onChange={() => undefined} />} /><FormControlLabel label="Start" labelPlacement="start" control={<CustomCheckbox onChange={() => undefined} />} /><FormControlLabel label="Bottom" labelPlacement="bottom" control={<CustomCheckbox onChange={() => undefined} />} /><FormControlLabel label="End" labelPlacement="end" control={<CustomCheckbox onChange={() => undefined} />} /></Stack></DemoCard>
    </ParentCard>
  </CodePage>
);

const RadioSet = ({ colors = false }: { colors?: boolean }) => (
  <RadioGroup row sx={{ justifyContent: 'center' }}>{(colors ? paletteColors : ['primary', 'secondary', 'primary'] as PaletteColor[]).map((color, index) => <CustomRadio key={`${color}-${index}`} color={color} checked={index === 0} onChange={() => undefined} />)}</RadioGroup>
);

const RadioPage = () => (
  <CodePage title="Radio">
    <ParentCard title="Radio" contentSx={contentGrid}>
      <DemoCard title="Custom" minHeight={154}><RadioSet /></DemoCard>
      <DemoCard title="Color with Label" minHeight={154}><Stack direction="row" spacing={0.3} flexWrap="wrap" justifyContent="center" useFlexGap>{paletteColors.map((color) => <FormControlLabel key={color} label={color === 'error' ? 'Danger' : color[0].toUpperCase() + color.slice(1)} control={<CustomRadio color={color} checked onChange={() => undefined} />} />)}</Stack></DemoCard>
      <DemoCard title="Default" minHeight={128}><RadioSet /></DemoCard>
      <DemoCard title="Default Colors" minHeight={128}><RadioSet colors /></DemoCard>
      <DemoCard title="Sizes" minHeight={142}><Stack direction="row" spacing={1}><CustomRadio size="small" checked onChange={() => undefined} /><CustomRadio checked onChange={() => undefined} /><CustomRadio checked sx={{ transform: 'scale(1.25)' }} onChange={() => undefined} /></Stack></DemoCard>
      <DemoCard title="Position" minHeight={142}><Stack direction="row" spacing={1.5} flexWrap="wrap" justifyContent="center"><FormControlLabel label="Top" labelPlacement="top" control={<CustomRadio checked onChange={() => undefined} />} /><FormControlLabel label="Start" labelPlacement="start" control={<CustomRadio onChange={() => undefined} />} /><FormControlLabel label="Bottom" labelPlacement="bottom" control={<CustomRadio onChange={() => undefined} />} /><FormControlLabel label="End" labelPlacement="end" control={<CustomRadio onChange={() => undefined} />} /></Stack></DemoCard>
    </ParentCard>
  </CodePage>
);

const DateField = ({ value, time = false }: { value: string; time?: boolean }) => <TextField fullWidth size="small" value={value} onChange={() => undefined} InputProps={{ endAdornment: <Typography variant="body2" color="text.secondary">{time ? '◷' : '▣'}</Typography> }} />;

const DateTimePage = () => (
  <CodePage title="Date Picker">
    <ParentCard title="Date Time" contentSx={contentGrid}>
      <DemoCard title="Basic"><DateField value={dateValues.basic} /></DemoCard>
      <DemoCard title="Different Design"><DateField value={dateValues.differentDesign} /></DemoCard>
      <DemoCard title="Timepicker"><DateField value={dateValues.time} time /></DemoCard>
    </ParentCard>
  </CodePage>
);

const SliderDemo = ({ value, range = false, disabled = false, discrete = false, volume = false }: { value: number | number[]; range?: boolean; disabled?: boolean; discrete?: boolean; volume?: boolean }) => {
  const [current, setCurrent] = useState<number | number[]>(value);
  return <Stack width="100%" spacing={0.2}>{volume && <Stack direction="row" alignItems="center" justifyContent="space-between"><IconVolume size={15} /><Slider value={current} onChange={(_, next) => setCurrent(next)} disabled={disabled} valueLabelDisplay="off" min={0} max={100} sx={{ flex: 1, mx: 1 }} aria-label={range ? 'Range volume' : 'Volume'} /><IconVolume size={15} /></Stack>}{!volume && <Slider value={current} onChange={(_, next) => setCurrent(next)} disabled={disabled} valueLabelDisplay="off" min={0} max={100} step={discrete ? 10 : 1} marks={discrete ? true : undefined} sx={{ width: '100%' }} aria-label={range ? 'Range' : 'Slider'} />}</Stack>;
};

const SliderPage = () => (
  <CodePage title="Slider">
    <ParentCard title="Slider" contentSx={threeColumnGrid}>
      <DemoCard title="Custom"><SliderDemo value={30} /></DemoCard>
      <DemoCard title="Volume"><SliderDemo value={35} volume /></DemoCard>
      <DemoCard title="Range"><SliderDemo value={[25, 65]} range /></DemoCard>
      <DemoCard title="Default"><SliderDemo value={30} /></DemoCard>
      <DemoCard title="Disabled"><SliderDemo value={30} disabled /></DemoCard>
      <DemoCard title="Volume"><SliderDemo value={45} volume /></DemoCard>
      <DemoCard title="Discrete"><SliderDemo value={20} discrete /></DemoCard>
      <DemoCard title="Range Default"><SliderDemo value={[25, 45]} range /></DemoCard>
    </ParentCard>
  </CodePage>
);

const switchRowSx = { transform: 'translateY(10px)' } as const;

const CustomSwitchSet = () => (
  <Stack sx={switchRowSx} direction="row" spacing={1.2} justifyContent="center" alignItems="center">
    <CustomSwitch checked onChange={() => undefined} />
    <CustomSwitch onChange={() => undefined} />
    <CustomSwitch checked disabled onChange={() => undefined} />
    <CustomSwitch disabled onChange={() => undefined} />
  </Stack>
);

const DefaultSwitchSet = ({ colors = false }: { colors?: boolean }) => (
  <Stack sx={switchRowSx} direction="row" spacing={1.2} justifyContent="center" alignItems="center">
    {(colors ? paletteColors : ['primary', 'primary', 'primary', 'primary'] as PaletteColor[]).map((color, index) => (
      <Switch key={`${color}-${index}`} color={color} checked={index % 2 === 0} disabled={!colors && index > 1} onChange={() => undefined} />
    ))}
  </Stack>
);

const SwitchPage = () => (
  <CodePage title="Switch">
    <ParentCard title="Switch" contentSx={contentGrid}>
      <DemoCard title="Custom"><CustomSwitchSet /></DemoCard>
      <DemoCard title="Default"><DefaultSwitchSet /></DemoCard>
      <DemoCard title="Default with Label" minHeight={154}><Stack sx={switchRowSx} alignItems="flex-start"><FormControlLabel label="Label" control={<Switch checked onChange={() => undefined} />} /><FormControlLabel label="Disabled" disabled control={<Switch checked={false} onChange={() => undefined} />} /></Stack></DemoCard>
      <DemoCard title="Sizes" minHeight={154}><Stack sx={switchRowSx} direction="row" spacing={1}><Switch size="small" checked onChange={() => undefined} /><Switch checked onChange={() => undefined} /></Stack></DemoCard>
      <DemoCard title="Default Colors"><DefaultSwitchSet colors /></DemoCard>
      <DemoCard title="Placement" minHeight={142}><Stack sx={switchRowSx} direction="row" spacing={1.4} flexWrap="wrap" justifyContent="center"><FormControlLabel label="Top" labelPlacement="top" control={<Switch onChange={() => undefined} />} /><FormControlLabel label="Start" labelPlacement="start" control={<Switch onChange={() => undefined} />} /><FormControlLabel label="Bottom" labelPlacement="bottom" control={<Switch onChange={() => undefined} />} /><FormControlLabel label="End" labelPlacement="end" control={<Switch onChange={() => undefined} />} /></Stack></DemoCard>
    </ParentCard>
  </CodePage>
);

export const FormElementsShowcase = ({ kind }: { kind: ShowcaseKind }) => {
  if (kind === 'autocomplete') return <AutocompletePage />;
  if (kind === 'button') return <ButtonPage />;
  if (kind === 'checkbox') return <CheckboxPage />;
  if (kind === 'radio') return <RadioPage />;
  if (kind === 'date-time') return <DateTimePage />;
  if (kind === 'slider') return <SliderPage />;
  return <SwitchPage />;
};
