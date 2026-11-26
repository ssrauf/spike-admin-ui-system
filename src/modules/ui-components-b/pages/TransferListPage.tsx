/**
 * TransferListPage — basic and enhanced transfer-list specimens.
 * ----------------------------------------------------------------------------
 * Reference: 125
 * [measured] basic panels are 160px wide × 186px tall; enhanced panels use a
 * 164px header and 4 visible rows. Checkboxes and arrows are interactive.
 */
import { Box, Button, Checkbox, Divider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { Breadcrumb, PageContainer, ParentCard } from '@/components/shared';
import { basicTransferItems, choiceItems, chosenItems } from '../data/componentData';
import DemoCard from '../components/DemoCard';

function TransferButtons({ onMove }: { onMove: (direction: 'right' | 'left') => void }) {
  return <Stack spacing={0.75} sx={{ width: 52 }}><Button variant="outlined" size="small" onClick={() => onMove('right')} sx={{ minWidth: 52, px: 0 }}>»</Button><Button variant="outlined" size="small" onClick={() => onMove('right')} sx={{ minWidth: 52, px: 0 }}>›</Button><Button variant="outlined" size="small" onClick={() => onMove('left')} sx={{ minWidth: 52, px: 0 }}>‹</Button><Button variant="outlined" size="small" onClick={() => onMove('left')} sx={{ minWidth: 52, px: 0 }}>«</Button></Stack>;
}

function BasicTransfer() {
  const [left, setLeft] = useState(basicTransferItems);
  const [right, setRight] = useState<string[]>([]);
  const move = (direction: 'right' | 'left') => {
    if (direction === 'right' && left.length) { setRight((items) => [...items, left[0]]); setLeft((items) => items.slice(1)); }
    if (direction === 'left' && right.length) { setLeft((items) => [...items, right[0]]); setRight((items) => items.slice(1)); }
  };
  const list = (items: string[]) => <Box sx={{ width: 162, height: 186, border: (theme) => `1px solid ${theme.palette.divider}`, borderRadius: 2, overflowY: 'auto', p: 1.5 }}>{items.map((item) => <Stack key={item} direction="row" alignItems="center" sx={{ height: 36 }}><Checkbox size="small" sx={{ p: 0, mr: 1 }} /><Typography sx={{ fontSize: '0.75rem' }}>{item}</Typography></Stack>)}</Box>;
  return <Stack direction="row" justifyContent="center" alignItems="center" spacing={2}>{list(left)}<TransferButtons onMove={move} />{list(right)}</Stack>;
}

function EnhancedTransfer() {
  const [leftSelected, setLeftSelected] = useState<string[]>([]);
  const [rightSelected, setRightSelected] = useState<string[]>([]);
  const [left, setLeft] = useState(choiceItems);
  const [right, setRight] = useState(chosenItems);
  const toggle = (item: string, side: 'left' | 'right') => { const setter = side === 'left' ? setLeftSelected : setRightSelected; setter((current) => current.includes(item) ? current.filter((value) => value !== item) : [...current, item]); };
  const move = (direction: 'right' | 'left') => { if (direction === 'right') { setRight((items) => [...items, ...leftSelected]); setLeft((items) => items.filter((item) => !leftSelected.includes(item))); setLeftSelected([]); } else { setLeft((items) => [...items, ...rightSelected]); setRight((items) => items.filter((item) => !rightSelected.includes(item))); setRightSelected([]); } };
  const panel = (title: string, items: string[], side: 'left' | 'right', selected: string[]) => <Box sx={{ width: 164, border: (theme) => `1px solid ${theme.palette.divider}`, borderRadius: 1, overflow: 'hidden' }}><Stack direction="row" alignItems="center" sx={{ height: 58, px: 1.25 }}><Checkbox size="small" sx={{ p: 0, mr: 1 }} /><Box><Typography sx={{ fontSize: '1rem', lineHeight: 1.05 }}>{title}</Typography><Typography color="text.secondary" sx={{ fontSize: '0.6875rem' }}>{selected.length}/4 selected</Typography></Box></Stack><Divider />{items.map((item) => <Stack key={item} direction="row" alignItems="center" sx={{ height: 36, px: 1.25 }}><Checkbox size="small" checked={selected.includes(item)} onChange={() => toggle(item, side)} sx={{ p: 0, mr: 1 }} /><Typography sx={{ fontSize: '0.6875rem' }}>{item}</Typography></Stack>)}</Box>;
  return <Stack direction="row" justifyContent="center" alignItems="center" spacing={2}>{panel('Choices', left, 'left', leftSelected)}<TransferButtons onMove={move} />{panel('Chosen', right, 'right', rightSelected)}</Stack>;
}

export default function TransferListPage() {
  return <PageContainer title="Transfer List" description="Transfer list component examples"><Breadcrumb title="Transfer List" items={[{ to: '/', title: 'Home' }, { title: 'Transfer List' }]} /><ParentCard title="Transfer List" contentSx={{ p: 3 }}><Stack spacing={2.5}><DemoCard title="Basic"><BasicTransfer /></DemoCard><DemoCard title="Enhanced"><EnhancedTransfer /></DemoCard></Stack></ParentCard></PageContainer>;
}
