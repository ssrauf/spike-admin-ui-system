/**
 * Widgets mock data — labels and values copied from screenshots 048–055.
 * ----------------------------------------------------------------------------
 * Reference: 048–055
 * [measured] Values and visible copy are kept here so page layouts stay presentational.
 * Customise: update these arrays when replacing the reference content with live data.
 */

export const articleCards = [
  { image: 'widgets.cards.article.dark', author: 'Andrew Grant', tag: 'Social', title: 'As yen tumbles, gadget-loving Japan goes for iPhones', views: '9,125', comments: '3', date: 'Mon, Dec 19' },
  { image: 'widgets.cards.article.pastel', author: 'Leo Pratt', tag: 'Gadget', title: 'Intel loses bid to revive antitrust case against patent foe Fortress', views: '4,150', comments: '38', date: 'Sun, Dec 18' },
  { image: 'widgets.cards.article.balls', author: 'Charles Nunez', tag: 'Health', title: 'COVID outbreak deepens as more lockdowns loom in China', views: '9,480', comments: '12', date: 'Sat, Dec 17' },
] as const;

export const products = [
  { image: 'widgets.cards.product.headphone', name: 'Boat Headphone', price: '$285', oldPrice: '$375', stars: 4 },
  { image: 'widgets.cards.product.macbook', name: 'MacBook Air Pro', price: '$900', oldPrice: '$650', stars: 5 },
  { image: 'widgets.cards.product.dress', name: 'Red Valvet Dress', price: '$200', oldPrice: '$150', stars: 3 },
  { image: 'widgets.cards.product.teddy', name: 'Cute Soft Teddybear', price: '$345', oldPrice: '$285', stars: 2 },
] as const;

export const friends = [
  { image: 'widgets.cards.avatar.andrew', name: 'Andrew Grant', place: 'El Salvador' },
  { image: 'widgets.cards.avatar.leo', name: 'Leo Pratt', place: 'Bulgaria' },
  { image: 'widgets.cards.avatar.charles', name: 'Charles Nunez', place: 'Nepal' },
  { image: 'widgets.cards.avatar.lora', name: 'Lora Powers', place: 'United States' },
] as const;

export const musicCards = [
  { image: 'widgets.cards.music.uptown', title: 'Uptown', artist: 'Jon Bon Jovi' },
  { image: 'widgets.cards.music.blank', title: 'Blank Space', artist: 'Madonna' },
  { image: 'widgets.cards.music.lean', title: 'Lean On', artist: 'Jennifer Lopez' },
] as const;

export const activities = [
  { icon: 'map', title: 'Trip to singapore', subtitle: 'working on', time: '5 mins' },
  { icon: 'database', title: 'Archived Data', subtitle: 'working on', time: '10 mins' },
  { icon: 'phone', title: 'Meeting with client', subtitle: 'pending', time: '15 mins' },
  { icon: 'desktop', title: 'Screening Task Team', subtitle: 'working on', time: '20 mins' },
] as const;

export const chartStats = [
  { value: '2,545', label: 'Followers', change: '+1.20%', kind: 'area' },
  { value: '15,480', label: 'Views', change: '-4.150%', kind: 'bars' },
  { value: '2,545', label: 'Earned', change: '+1.20%', kind: 'area-alt' },
] as const;
