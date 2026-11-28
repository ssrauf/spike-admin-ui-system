# captions.events use cases

The preserved project is a full real-time captioning application rather than a standalone UI component. Its source includes distinct broadcaster and viewer routes, event management, authentication, caption history, and Supabase migrations.

## Conference accessibility

A host can create an event and broadcast live captions to attendees. Viewers open the public event URL and can select a supported language for browser-based translation. This can help international attendees follow spoken sessions. The audio is sent to ElevenLabs for transcription, and the text is stored and distributed through Supabase; only translation is performed locally in supported browsers.

## Corporate webinars

A company can use separate broadcaster and viewer interfaces for a remote presentation. The organizer authenticates with GitHub, starts recording from an event-specific page, and shares its viewer URL with employees. Use a dedicated Supabase project and confirm public-read policies fit the organization's access and retention requirements before using internal meeting content.

## Educational lectures

An instructor can broadcast a lecture, while students view captions and select a browser-supported translation language. Stored captions can support review after the session. Configure the project's retention and access policies before storing student or classroom information.

## Public events and product launches

An event organizer can share a viewer URL without requiring each viewer to sign in, while keeping event creation and broadcasting on the authenticated organizer side. This is appropriate only when caption transcripts and event metadata are intended to be public under the project's current Supabase policies.

The Chrome Translator and Language Detector APIs require compatible Chrome versions and may not be available in every browser. Original-language caption viewing is separate from those browser features. These use cases describe the pinned upstream project; no new application code was authored for this addition.
