/**
 * FAQ data — screenshot 022.
 * -----------------------------------------------------------------------------
 * Customise questions and answers here; the page component owns only the open
 * accordion state so the first answer starts expanded like the reference.
 */
export interface FaqItem {
  question: string;
  answer: string;
}
export const faqItems: FaqItem[] = [
  {
    question: 'What is an Admin Dashboard?',
    answer:
      "Admin Dashboard is the backend interface of a website or an application that helps to manage the website’s overall content and settings. It is widely used by the site owners to keep track of their website, make changes to their content, and more.",
  },
  {
    question: 'What should an admin dashboard template include?',
    answer: 'A ready-to-use admin dashboard template should include the essential pages, navigation, data views, and settings needed to manage a product.',
  },
  {
    question: 'Why should I buy admin templates from Wrappixel?',
    answer: 'Wrappixel templates provide a polished foundation that is easy to customise and maintain.',
  },
  {
    question: 'Do Wrappixel offers a money back guarantee?',
    answer: 'Please review the current purchase terms for details about eligibility and support.',
  },
];
