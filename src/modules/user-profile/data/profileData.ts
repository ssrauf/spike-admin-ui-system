/**
 * User profile mock data — screenshots 023–029, 158.
 * -----------------------------------------------------------------------------
 * [measured] Names, labels and counts mirror the reference captures verbatim.
 * Customise: edit these arrays to change the static demo content without
 * touching layout components.
 */
export interface Person {
  name: string;
  location: string;
  avatar: string;
  followed?: boolean;
}

export const people: Person[] = [
  { name: 'Ray Young', location: 'Japan', avatar: 'user-profile.chat-avatar-1', followed: true },
  { name: 'Maggie Lyons', location: 'North Macedonia', avatar: 'user-profile.photo-2' },
  { name: 'Evan Fox', location: 'Tunisia', avatar: 'user-profile.photo-3', followed: true },
  { name: 'Dora Carter', location: 'Djibouti', avatar: 'user-profile.photo-4' },
  { name: 'Mario Craig', location: 'South Africa', avatar: 'user-profile.photo-5', followed: true },
  { name: 'Elnora Garner', location: 'Burundi', avatar: 'user-profile.photo-6', followed: true },
  { name: 'Mack McClure', location: 'Canada', avatar: 'user-profile.photo-7', followed: false },
  { name: 'Olin McCullough', location: 'Brazil', avatar: 'user-profile.photo-8', followed: true },
  { name: 'Jody McKnight', location: 'France', avatar: 'user-profile.photo-9', followed: true },
];

export const friends: Person[] = [
  { name: 'Mack McClure', location: 'Canada', avatar: 'user-profile.photo-7', followed: true },
  { name: 'Olin McCullough', location: 'Brazil', avatar: 'user-profile.photo-8', followed: true },
  { name: 'Jody McKnight', location: 'France', avatar: 'user-profile.photo-9', followed: true },
  { name: 'Ray Young', location: 'Japan', avatar: 'user-profile.chat-avatar-1', followed: true },
  { name: 'Maggie Lyons', location: 'North Macedonia', avatar: 'user-profile.photo-2', followed: true },
  { name: 'Evan Fox', location: 'Tunisia', avatar: 'user-profile.photo-3', followed: true },
];

export const recentChats = [
  { name: 'James Johnson', role: 'You: Disloke badtvaagi sid...', time: '5 minutes', avatar: 'user-profile.chat-avatar-1', online: true },
  { name: 'Maria Hernandez', role: 'Hir jogam igeabanacka owa...', time: '1 minute', avatar: 'user-profile.chat-avatar-2' },
  { name: 'David Smith', role: 'You: Doj mutrolpol ev wat ...', time: '6 minutes', avatar: 'user-profile.chat-avatar-3' },
  { name: 'Maria Rodriguez', role: 'Uc mecnim pizadarru ino w...', time: '1 minute', avatar: 'user-profile.chat-avatar-4' },
  { name: 'Robert Smith', role: 'You: Gamuder ki raswil i faf.', time: '5 minutes', avatar: 'user-profile.chat-avatar-5' },
  { name: 'Joseph Sarah', role: 'You: Nulwaln kop kaeeh c...', time: '2 minutes', avatar: 'user-profile.chat-avatar-6' },
  { name: 'Thomas Smith', role: 'You: Lollilud atahha ohaig...', time: '10 minutes', avatar: 'user-profile.chat-avatar-7' },
  { name: 'David Elizabeth', role: 'You: Isiae enibub ofe ia nud.', time: '1 minute', avatar: 'user-profile.chat-avatar-8' },
];

export const photoSlots = Array.from({ length: 9 }, (_, i) => `user-profile.photo-${i + 1}`);

export const galleryItems = [
  { image: 'user-profile.gallery-1', name: 'Sug juulewoe no.jpg', date: 'Mon, Nov 16, 2026' },
  { image: 'user-profile.gallery-2', name: 'Emvu eweotete cele.jpg', date: 'Mon, Nov 16, 2026' },
  { image: 'user-profile.gallery-3', name: 'Rocko ujonic jedecej.jpg', date: 'Mon, Nov 16, 2026' },
  { image: 'user-profile.gallery-4', name: 'Tispe pegom buz.jpg', date: 'Mon, Nov 16, 2026' },
  { image: 'user-profile.gallery-5', name: 'Fes ov nul.jpg', date: 'Mon, Nov 16, 2026' },
  { image: 'user-profile.gallery-6', name: 'Ruhzod ojdos niswul.jpg', date: 'Tue, Nov 17, 2026' },
];
