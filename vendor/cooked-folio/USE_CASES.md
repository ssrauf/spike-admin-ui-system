# Cooked-folio use cases

Cooked-folio is a full developer-portfolio application, not a collection of drop-in components. These use cases are grounded in the upstream project’s pages, integrations, configuration, and contact flow. See the exact source in [`upstream-source/`](upstream-source/) and the original [README](https://github.com/shahriaravi/cooked-folio/blob/8917e9b3395dc723d027f2d5027f0c96fe785afb/README.md).

## Developer portfolio site

Use the homepage and portfolio sections to introduce a developer, present projects, experience, education, and technical stack, and link out to a résumé and social profiles. The GitHub contribution heatmap and Discord/Spotify integrations can add current activity when configured with the owner’s own accounts and credentials.

## Freelancer landing page

Use the contact page and its chat-style form for prospective clients, then configure the Discord webhook to route inquiries to a private channel. The Cal.com embed can provide a direct consultation-booking path. Update the links, portfolio content, contact destination, and site URL before deployment.

## Tech-community profile

Use Discord presence, Spotify now-playing, and GitHub contribution/activity cards to show a community-facing snapshot alongside projects and interests. These integrations require valid service configuration and can be omitted or disabled when they are not appropriate.

## Personal brand and writing hub

Use the writing section for MDX articles with reading-time metadata and share controls, and use the existing Open Graph/metadata routes for previews. The site configuration and portfolio sections provide one place to adapt identity, links, keywords, and professional history.

These are use-case descriptions for the preserved project; no new UI components or integrations were authored for this addition.
