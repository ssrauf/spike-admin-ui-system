/**
 * Image slots — module: user-profile.
 * -----------------------------------------------------------------------------
 * Reference: 023–029, 158. Every local crop is replaceable through its
 * suggestedPath; the UI renders all assets with ImageSlot.
 * Customise: set a different `src` or replace files under public/images/user-profile.
 */
import type { ImageSpec } from '@/assets/imageSpec.types';

const avatar = (id: string, description: string, size: number, screenshot: string): ImageSpec => ({
  id,
  kind: 'avatar',
  description,
  purpose: 'User profile, chat list, follower or friend avatar.',
  usedIn: ['src/modules/user-profile/pages/ChatsPage.tsx', 'src/modules/user-profile/components/profile/ProfileHero.tsx'],
  screenshots: [screenshot],
  displaySize: { width: size, height: size },
  recommendedSize: { width: size * 3, height: size * 3 },
  aspectRatio: '1:1',
  formats: ['png', 'webp'],
  transparent: false,
  notes: 'Keep the crop centred on the 3D character head and shoulders.',
  suggestedPath: `public/images/user-profile/${id.split('.').pop()}.png`,
  src: `/images/user-profile/${id.split('.').pop()}.png`,
  alt: description,
});

const images: ImageSpec[] = [
  {
    id: 'user-profile.cover', kind: 'banner', description: 'Abstract pastel profile cover with spheres and flowing shapes',
    purpose: 'Profile hero cover behind Mathew Anderson’s avatar.', usedIn: ['src/modules/user-profile/components/profile/ProfileHero.tsx'], screenshots: ['024', '026', '027'],
    displaySize: { width: 930, height: 280 }, recommendedSize: { width: 1860, height: 560 }, aspectRatio: '4.11:1', formats: ['png', 'webp'], transparent: false,
    notes: 'Use the measured full-width cover crop; keep the large peach sphere near centre.', suggestedPath: 'public/images/user-profile/profile-cover.png', src: '/images/user-profile/profile-cover.png', alt: 'Abstract pastel profile cover',
  },
  avatar('user-profile.profile-avatar', 'Mathew Anderson profile avatar', 88, '024'),
  { id: 'user-profile.post-media', kind: 'thumbnail', description: 'Yellow Ridley book graphic with paper planes', purpose: 'Large media image in the profile feed post.', usedIn: ['src/modules/user-profile/pages/ProfilePage.tsx'], screenshots: ['025', '029'], displaySize: { width: 574, height: 293 }, recommendedSize: { width: 1148, height: 586 }, aspectRatio: '1.96:1', formats: ['png', 'webp'], transparent: false, notes: 'Rounded 28px corners in the feed; cropped from the reference media.', suggestedPath: 'public/images/user-profile/ridley-post.png', src: '/images/user-profile/ridley-post.png', alt: 'Ridley book graphic', },
  { id: 'user-profile.chat-media', kind: 'thumbnail', description: 'Dark abstract ring and branch image', purpose: 'Shared media preview inside the chat conversation.', usedIn: ['src/modules/user-profile/pages/ChatsPage.tsx'], screenshots: ['023'], displaySize: { width: 202, height: 134 }, recommendedSize: { width: 404, height: 268 }, aspectRatio: '1.5:1', formats: ['png', 'webp'], transparent: false, notes: 'Keep the dark crop and rounded 15px corners.', suggestedPath: 'public/images/user-profile/chat-media.png', src: '/images/user-profile/chat-media.png', alt: 'Shared chat media', },
];

for (let i = 1; i <= 9; i += 1) {
  images.push({ id: `user-profile.photo-${i}`, kind: 'avatar', description: `Profile photo ${i}`, purpose: 'Small photo tile in the Photos card.', usedIn: ['src/modules/user-profile/components/profile/PhotosCard.tsx'], screenshots: ['025', '029', '158'], displaySize: { width: 74, height: 74 }, recommendedSize: { width: 222, height: 222 }, aspectRatio: '1:1', formats: ['png', 'webp'], transparent: false, notes: 'Square crop with 5px rounded corners.', suggestedPath: `public/images/user-profile/photo-${i}.png`, src: `/images/user-profile/photo-${i}.png`, alt: `Profile photo ${i}` });
}

for (let i = 1; i <= 8; i += 1) {
  images.push(avatar(`user-profile.chat-avatar-${i}`, `Chat contact ${i}`, 36, '023'));
}

for (let i = 1; i <= 6; i += 1) {
  images.push({ id: `user-profile.gallery-${i}`, kind: 'thumbnail', description: `Gallery image ${i}`, purpose: 'Gallery card image.', usedIn: ['src/modules/user-profile/pages/GalleryPage.tsx'], screenshots: ['027', '028'], displaySize: { width: 296, height: 177 }, recommendedSize: { width: 592, height: 354 }, aspectRatio: '5:3', formats: ['png', 'webp'], transparent: false, notes: 'Use object-fit cover with 14px top corners.', suggestedPath: `public/images/user-profile/gallery-${i}.png`, src: `/images/user-profile/gallery-${i}.png`, alt: `Gallery image ${i}` });
}

export default images;
