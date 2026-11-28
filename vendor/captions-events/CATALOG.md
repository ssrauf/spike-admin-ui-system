# captions.events source catalog

The complete pinned upstream tree is preserved at [`upstream-source/`](upstream-source/) with its original paths: 113 tracked entries totaling 999,438 bytes. No route or component was merged into the host app.

## Application routes

| Route or area | Exact upstream path | Purpose in the source project |
|---|---|---|
| Public landing page | [`app/page.tsx`](upstream-source/app/page.tsx) | Introduces the live caption service. |
| Sign-in and sign-up | [`app/auth/signin/page.tsx`](upstream-source/app/auth/signin/page.tsx), [`app/auth/signup/page.tsx`](upstream-source/app/auth/signup/page.tsx), [`app/auth/callback/route.ts`](upstream-source/app/auth/callback/route.ts) | GitHub sign-in, account creation, and OAuth callback flow. |
| Event dashboard | [`app/dashboard/page.tsx`](upstream-source/app/dashboard/page.tsx), [`app/dashboard/create/page.tsx`](upstream-source/app/dashboard/create/page.tsx) | List and create broadcaster-owned caption events. |
| Broadcaster | [`app/broadcast/[uid]/page.tsx`](upstream-source/app/broadcast/%5Buid%5D/page.tsx) | Capture speech, display transcription, and broadcast captions for an event. |
| Viewer | [`app/view/[uid]/page.tsx`](upstream-source/app/view/%5Buid%5D/page.tsx) | View live captions and choose on-device translation where supported. |
| Scribe token API | [`app/api/scribe-token/route.ts`](upstream-source/app/api/scribe-token/route.ts) | Server-side token endpoint for ElevenLabs realtime transcription. |
| Shared layout and styles | [`app/layout.tsx`](upstream-source/app/layout.tsx), [`app/globals.css`](upstream-source/app/globals.css), [`styles/globals.css`](upstream-source/styles/globals.css) | App shell, theme setup, and global styling. |

## Other source categories

| Category | Tracked entries | Original location |
|---|---:|---|
| components | 64 | Feature components and the separate shadcn/ui primitive files. |
| hooks | 2 | Client-side state and browser interaction helpers. |
| lib | 4 | Supabase clients and shared application utilities. |
| public | 7 | Original brand, placeholder, and social-preview assets. |
| supabase | 6 | Project configuration, three SQL migrations, and tracked CLI metadata. |
| .vscode | 2 | Original editor workspace settings. |
| (root files) | 16 | Original README and feature guides, package manifests/lockfile, Next/Tailwind/TypeScript configs, and blank environment template. |

## Database migrations and access model

The three migrations under [`supabase/migrations/`](upstream-source/supabase/migrations/) create event and caption tables, enable caption Realtime, and add caption language metadata. The pinned SQL permits public `SELECT` on both `events` and `captions` using `USING (true)`, while owner checks govern event mutations and caption inserts. This appears intended to support unauthenticated viewers, but it means event metadata and transcript text are readable by anyone who can query the project. Review and adapt the policies before putting sensitive or private events on the service.

The supplied project description says translation occurs in viewers’ browsers. This is distinct from transcription: broadcaster audio is sent to ElevenLabs, and resulting caption text is stored and broadcast through Supabase Realtime. Do not infer that audio/transcript data remains only on the viewer device.

The upstream README’s clone command uses the placeholder `yourusername/v0_realtime_scribe`; the verified repository is [`elevenlabs/captions.events`](https://github.com/elevenlabs/captions.events). See [dependencies/setup](DEPENDENCIES.md), [use cases](USE_CASES.md), and [attribution](ATTRIBUTION.md).
