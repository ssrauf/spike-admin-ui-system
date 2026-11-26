/**
 * TiptapEditorPage — compact rich-text editor demo.
 * ----------------------------------------------------------------------------
 * Reference: 072. [measured] editor begins 24px inside the card, toolbar 38px,
 * writing area 164px. Customise toolbar commands in the button row below.
 */
import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Box, Button, Card, Divider, Stack, Typography } from '@mui/material';
import { PageContainer, Breadcrumb } from '@/components/shared';
import { toolbarLabels } from '../data/forms';

export default function TiptapEditorPage() {
  const editor = useEditor({ extensions: [StarterKit], content: '<p>Type here...</p>' });
  return (
    <PageContainer title="Tiptap Editor" description="Spike Admin Tiptap rich text editor">
      <Box sx={{ width: '100%' }}>
        <Breadcrumb title="Tiptap Editor" items={[{ to: '/', title: 'Home' }, { title: 'Tiptap Editor' }]} />
        <Card sx={{ p: 0 }}>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 2.5, py: 1.65, minHeight: 56 }}>
            <Typography variant="h6" sx={{ fontSize: '0.95rem' }}>Tiptap Editor</Typography>
          </Stack>
          <Divider />
          <Box sx={{ p: 3 }}>
            <Box sx={{ border: 1, borderColor: 'grey.300', borderRadius: 1.5, overflow: 'hidden' }}>
              <Stack direction="row" alignItems="center" spacing={0.35} sx={{ px: 1, height: 38, bgcolor: 'grey.100', borderBottom: 1, borderColor: 'divider' }}>
                {toolbarLabels.map((label, index) => <Button key={`${label}-${index}`} size="small" variant="text" onClick={() => { if (!editor) return; if (label === 'B') editor.chain().focus().toggleBold().run(); if (label === 'I') editor.chain().focus().toggleItalic().run(); if (label === 'S') editor.chain().focus().toggleStrike().run(); }} sx={{ minWidth: index === 0 ? 84 : 27, p: 0.25, color: 'text.secondary', fontWeight: index === 1 ? 700 : 500, fontStyle: index === 2 ? 'italic' : 'normal' }}>{label}</Button>)}
              </Stack>
              <Box sx={{ '& .ProseMirror': { minHeight: 164, p: 1.5, outline: 0, fontSize: '0.875rem' } }}><EditorContent editor={editor} /></Box>
            </Box>
          </Box>
        </Card>
      </Box>
    </PageContainer>
  );
}
