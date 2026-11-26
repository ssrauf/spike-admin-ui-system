/**
 * Users v2 mock data — text and counts transcribed from screenshots 030–036.
 * ----------------------------------------------------------------------------
 * Customise: edit these arrays to change visible people, posts, projects or
 * gallery cards without changing layout components.
 */
export interface TeamMember { name: string; location: string; avatar: string; followed?: boolean }
export interface Project { name: string; role: string; avatar: string; tone: 'info' | 'warning' | 'success' }
export interface GalleryItem { title: string; date: string; image: string }

export const teamMembers: TeamMember[] = [
  { name: 'Antonio Boyd', location: 'Solomon Islands', avatar: 'user-profile-v2.avatar.macky' },
  { name: 'Adelaide Fox', location: 'Marshall Islands', avatar: 'user-profile-v2.avatar.deran' },
  { name: 'Lewis Dixon', location: 'Russian Federation', avatar: 'user-profile-v2.avatar.jonathan' },
  { name: 'Ray Malone', location: 'Afghanistan', avatar: 'user-profile-v2.avatar.carry' },
  { name: 'Jesse Meyer', location: 'Somalia', avatar: 'user-profile-v2.avatar.macky', followed: true },
  { name: 'Philip Herrera', location: 'Croatia', avatar: 'user-profile-v2.avatar.himesh' },
  { name: 'Carter Gordon', location: 'United States', avatar: 'user-profile-v2.avatar.deran' },
  { name: 'Brenda Rhodes', location: 'Canada', avatar: 'user-profile-v2.avatar.jonathan' },
  { name: 'Liza Owens', location: 'Germany', avatar: 'user-profile-v2.avatar.carry' },
];

export const projects: Project[] = [
  { name: 'Agnes Cortez', role: 'Paralegal', avatar: 'user-profile-v2.avatar.macky', tone: 'info' },
  { name: 'Gussie Jacobs', role: 'Professional Coach', avatar: 'user-profile-v2.avatar.deran', tone: 'warning' },
  { name: 'Claudia Ferguson', role: 'Managing Partner', avatar: 'user-profile-v2.avatar.jonathan', tone: 'info' },
];

export const galleryItems: GalleryItem[] = [
  { title: 'Zotwow pewpocra nu.jpg', date: 'Mon, Nov 16, 2026', image: 'user-profile-v2.connection.book-innovation' },
  { title: 'Odpam ob iomirfid.jpg', date: 'Mon, Nov 16, 2026', image: 'user-profile-v2.connection.book-psalms' },
  { title: 'Ve ja kof.jpg', date: 'Mon, Nov 16, 2026', image: 'user-profile-v2.connection.book-money' },
  { title: 'Elme ek ihufamej.jpg', date: 'Mon, Nov 16, 2026', image: 'user-profile-v2.connection.headphones' },
  { title: 'Ja tog dij.jpg', date: 'Mon, Nov 16, 2026', image: 'user-profile-v2.connection.laptop' },
  { title: 'Lof beteog korup.jpg', date: 'Tue, Nov 17, 2026', image: 'user-profile-v2.connection.gamepad' },
  { title: 'Nedam vup.jpg', date: 'Tue, Nov 17, 2026', image: 'user-profile-v2.connection.book-innovation' },
  { title: 'Kepom feg.jpg', date: 'Tue, Nov 17, 2026', image: 'user-profile-v2.connection.book-psalms' },
  { title: 'Rimak luj.jpg', date: 'Tue, Nov 17, 2026', image: 'user-profile-v2.connection.book-money' },
];

export const posts = [
  { author: 'Macky Dawn', time: '15 min ago', avatar: 'user-profile-v2.avatar.macky', text: 'Owitizteb ti gakin litwa te keb bitku uho ib jifetnap umucuc le wek fuh kumcsej aho. Rabmaz cepidfot juwtdow omcauna zhibrev kesokowa ogrot medcag esieri letejdo pawolm merjebusa ahna.', image: 'user-profile-v2.connection.book-innovation', likes: '67', comments: '2' },
  { author: 'Himesh R', time: '15 min ago', avatar: 'user-profile-v2.avatar.himesh', text: 'Totoko patdirdek riiuhul goha suhned nis citwim cipeuku ci codofj whit mizwvas ehi eho fel kieuhue. Mo em aderag mivig dewirib imujucu guzu ta uveho zec up soc elajp kembaoma vivaji zarikku.', image: 'user-profile-v2.connection.book-psalms', likes: '129', comments: '0' },
];

export const comments = [
  { author: 'Deran Mac', time: '8 min ago', avatar: 'user-profile-v2.avatar.deran', text: 'Kangim fum limit gu bciuwin laisdu zinartut dofsadi igphulo sar veduk afehaj ronku joc tuakevi ojwu. Woepu ju cituvu nu la ivge nomop lebaba puvac fuwuwef hopaja hyo ov sice.', likes: '55', reply: 'Reply (0)' },
  { author: 'Jonathan Bg', time: '5 min ago', avatar: 'user-profile-v2.avatar.jonathan', text: 'Ad zoc lafo mezfofeu sobbip rafkadi raobu ganasga zo herwzob lan ze ake. Evho ipe ujasu faik nab cer wadrot weh segu va lidper holle dazlen rovublej zardup porbaz.', likes: '68', reply: 'Reply (1)' },
  { author: 'Carry minati', time: 'just now', avatar: 'user-profile-v2.avatar.carry', text: 'Ukipotno zutumo ik wa so zelbevu uev lanjwsig biloru i pivreat. Lut sod cém bol hukdestac radupwifa pf sazaj mom teva lesde vujow kofgma tonnu hupilmaw.', likes: '', reply: '' },
];
