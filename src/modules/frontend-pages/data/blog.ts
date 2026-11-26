/**
 * Blog data — article metadata and body copy visible in references 155–156.
 * ----------------------------------------------------------------------------
 * Reference: 155, 156
 * [measured] article title 30px/600; body content uses 14px line-height 1.45.
 * Customise: edit the copy here while keeping the page structure in BlogDetailPage.
 */
export const blogArticle = {
  title: 'Business from the brink of ruin by optimizing our website….',
  category: 'Lifestyle',
  readTime: '2 min Read',
  views: '45',
  comments: '4',
  date: '08 Nov 2024',
  heading: 'Main Heading & Points',
  intro:
    "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the",
  bullets: ['Vivamus eu lacus scelerisque, placerat commodo lectus.', 'Etiam et ante at ex porta fringilla.', 'Nullam dignissim sem eu magna aliquet, sit amet volutpat tellus'],
  secondParagraph:
    'Unknown printer took a galley of type and scrambled it to make a type specimen book. It has survived not only five centuries, but also the leap into electronic typesetting, remaining essentially unchanged. It was popularised in the',
  callout:
    'We are a dedicated team of passionate product managers, developers, UX/UI designers, QA engineers experts helping businesses from new startups',
  outro:
    "There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words which don't look even slightly believable making this the first true generator on the Internet. It uses a dictionary",
  tags: ['Trends', 'Design', 'Research'],
} as const;
