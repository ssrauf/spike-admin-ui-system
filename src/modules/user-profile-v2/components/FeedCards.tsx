/**
 * FeedCards — profile feed composer, posts and comments.
 * ----------------------------------------------------------------------------
 * Reference: 031–033. [measured] post cards use 24px inner padding and a
 * 16px divider rhythm. Customise post text/counts in data/profileData.ts.
 */
import { useState } from 'react';
import { Box, Button, Card, Divider, InputBase, Stack, Tab, Tabs, Typography } from '@mui/material';
import { IconBold, IconItalic, IconLink, IconList, IconMessageCircle, IconPaperclip, IconShare, IconThumbUp, IconUnderline, IconMoodSmile } from '@/icons';
import ImageSlot from '@/components/shared/ImageSlot';
import { comments, posts } from '../data/profileData';
import { MoreButton, PersonAvatar } from './ProfileParts';

export const FeedCard = () => {
  const [tab, setTab] = useState(0);
  return (
    <Card sx={{ p: 3, mb: 2 }}>
      <Tabs value={tab} onChange={(_, value: number) => setTab(value)} sx={{ minHeight: 42, mb: 2 }}><Tab label="Feeds" sx={{ minHeight: 42 }} /><Tab label="Timeline" sx={{ minHeight: 42 }} /></Tabs>
      {tab === 0 ? <>
        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2, p: 2.5 }}>
          <Stack direction="row" spacing={1.5} alignItems="center"><PersonAvatar id="user-profile-v2.avatar.mike" size={28} /><Typography variant="body2" sx={{ fontWeight: 600 }}>Mike Nielsen</Typography></Stack>
          <Typography color="text.secondary" variant="body2" sx={{ my: 2 }}>What's in your mind?</Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, bgcolor: 'background.default', borderRadius: 2, px: 2, py: 1 }}>
            <IconBold size={16} /><IconItalic size={16} /><IconUnderline size={16} /><IconLink size={16} /><IconList size={16} /><IconList size={16} />
          </Box>
          <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mt: 1.5 }}>
            <Stack direction="row" spacing={2} color="text.secondary"><Stack direction="row" spacing={0.5} alignItems="center"><IconPaperclip size={15} /><Typography variant="body2">Attachments</Typography></Stack><Stack direction="row" spacing={0.5} alignItems="center"><IconLink size={15} /><Typography variant="body2">Link</Typography></Stack><Stack direction="row" spacing={0.5} alignItems="center"><IconMoodSmile size={15} /><Typography variant="body2">Emoji</Typography></Stack></Stack>
            <Button variant="contained" size="small">Post</Button>
          </Stack>
        </Box>
        {posts.map((post) => <PostCard key={post.author} {...post} />)}
      </> : <Timeline />}
    </Card>
  );
};

interface PostProps { author: string; time: string; avatar: string; text: string; image: string; likes: string; comments: string }
const PostCard = ({ author, time, avatar, text, image, likes, comments: commentCount }: PostProps) => <Card variant="outlined" sx={{ mt: 2, p: 2.5, boxShadow: 'none' }}>
  <Stack direction="row" alignItems="center" spacing={1.5}><PersonAvatar id={avatar} size={36} /><Box sx={{ flexGrow: 1 }}><Typography variant="body2" sx={{ fontWeight: 600 }}>{author}</Typography><Typography variant="caption" color="text.secondary">{time}</Typography></Box><MoreButton /></Stack>
  <Typography variant="body2" sx={{ mt: 1.5, lineHeight: 1.55 }}>{text}</Typography>
  <ImageSlot id={image} width="100%" height={178} shape="rounded" sx={{ mt: 1.5 }} />
  <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mt: 1.5 }}><Stack direction="row" spacing={2}><Stack direction="row" spacing={0.75} alignItems="center" color="primary.main"><IconThumbUp size={17} /><Typography variant="body2">{likes}</Typography></Stack><Stack direction="row" spacing={0.75} alignItems="center"><IconMessageCircle size={17} /><Typography variant="body2">{commentCount}</Typography></Stack></Stack><IconShare size={17} /></Stack>
  <Divider sx={{ mt: 2 }} />
  <Stack direction="row" spacing={1} alignItems="center" sx={{ pt: 1.5 }}><PersonAvatar id={avatar} size={28} /><InputBase placeholder="Comment" fullWidth sx={{ border: 1, borderColor: 'divider', borderRadius: 3, px: 1.5, py: 0.25, fontSize: 12 }} /><Button variant="contained" size="small">Comment</Button></Stack>
</Card>;

export const CommentThread = () => (
  <Card sx={{ p: 3 }}>
    <ImageSlot id="user-profile-v2.connection.book-innovation" width="100%" height={38} shape="rounded" sx={{ mb: 2 }} />
    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}><IconThumbUp size={18} color="currentColor" /><Typography variant="body2">67</Typography><IconMessageCircle size={18} /><Typography variant="body2">2</Typography><Box sx={{ flexGrow: 1 }} /><IconShare size={17} /></Stack>
    <Divider />
    {comments.map((comment) => <Box key={comment.author} sx={{ py: 2, ml: 2, borderBottom: 1, borderColor: 'divider' }}><Stack direction="row" spacing={1.5} alignItems="center"><PersonAvatar id={comment.avatar} size={34} /><Box sx={{ flexGrow: 1 }}><Typography variant="body2" sx={{ fontWeight: 600 }}>{comment.author}</Typography><Typography variant="caption" color="text.secondary">{comment.time}</Typography></Box><MoreButton /></Stack><Typography variant="body2" sx={{ mt: 1.25, lineHeight: 1.55 }}>{comment.text}</Typography><Stack direction="row" justifyContent="space-between" sx={{ mt: 1.5 }}><Stack direction="row" spacing={0.75} alignItems="center" color="primary.main"><IconThumbUp size={16} /><Typography variant="body2">{comment.likes}</Typography></Stack><Typography variant="body2" color="primary.main">{comment.reply}</Typography></Stack></Box>)}
    <Stack direction="row" spacing={1} alignItems="center" sx={{ pt: 2 }}><PersonAvatar id="user-profile-v2.avatar.mike" size={30} /><InputBase placeholder="Comment" fullWidth sx={{ border: 1, borderColor: 'divider', borderRadius: 3, px: 1.5, py: 0.25, fontSize: 12 }} /><Button variant="contained" size="small">Comment</Button></Stack>
  </Card>
);

const Timeline = () => <Box sx={{ py: 5, textAlign: 'center' }}><Typography color="text.secondary">Profile timeline</Typography></Box>;
