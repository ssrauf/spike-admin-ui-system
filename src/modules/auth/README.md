# Module: auth — Auth & utility pages

## Pages
| Route | Page file | Screenshots | Layout |
|---|---|---|---|
| `/auth/auth1/login` | `pages/LoginAuth1Page.tsx` | 136 | blank |
| `/auth/auth2/login` | `pages/LoginAuth2Page.tsx` | 137 | blank |
| `/auth/auth1/forgot-password` | `pages/ForgotPasswordPage.tsx` | 138 | blank |
| `/auth/auth1/two-steps` | `pages/TwoStepsAuth1Page.tsx` | 139 | blank |
| `/auth/auth2/two-steps` | `pages/TwoStepsAuth2Page.tsx` | 140 | blank |
| `/auth/error` | `pages/ErrorPage.tsx` | 141 | blank |
| `/auth/maintenance` | `pages/MaintenancePage.tsx` | 142 | blank |
| `/l1` | `pages/ErrorPage.tsx` | 143 | blank |

## Screenshot analysis
### 136 — auth1 login
- Layout: full viewport blank canvas; centered white card is approximately 1128×710px in the 1920px reference pixels, with a two-column composition. Left column contains the 31px Spike logo/wordmark and the enlarged security illustration below. Right column begins at the card midpoint and is vertically centered.
- Elements: heading `Welcome to Spike Admin`; subtitle `Your Admin Dashboard`; outlined Google and FB social buttons; divider text `or sign in with`; `Username` and `Password` fields; checked `Remember this Device`; `Forgot Password ?`; blue `Sign In` button; `New to Spike? Create an account` footer link.
- Interactions: credentials are controlled inputs; remember checkbox toggles; social, forgot-password, create-account, and logo links are navigable controls.
- Images: `auth.auth.hero` at 390×360px. Cyan upper-right organic blob and coral lower-left circle are decorative theme shapes.

### 137 — auth2 login
- Layout: same auth canvas and decorative shapes, but the white card collapses to approximately 450px wide and is centered. Logo is centered near the top with a compact form below.
- Elements: all login strings and controls from 136 are retained; social buttons are equal-width and the fields/action span the card content width.
- Interactions: same as 136.
- Images: no illustration slot is visible in this compact state; `auth.auth.hero` remains used by the shared wide composition.

### 138 — auth1 forgot password
- Layout: centered white card is approximately 1320×692px with logo at the upper-left, illustration in the left half, and form in the right half.
- Elements: heading `Forgot your password?`; copy `Please enter the email address associated with your account and` followed by `We will email you a link to reset your password.`; `Email Address` field; `Forgot Password` primary button; pale `Back to Login` button.
- Interactions: email input is controlled; Back to Login returns to auth1 login.
- Images: `auth.auth.hero` at 390×360px.

### 139 — auth1 two-step verification
- Layout: same approximately 1320×692px two-column card as 138, with six code fields in the right form column.
- Elements: heading `Two Step Verification`; copy `We sent a verification code to your mobile. Enter the` and `code from the mobile in the field below.`; masked phone `******1234`; label `Type your 6 digits security code`; six fields; `Verify My Account`; `Didn't get the code? Resend`.
- Interactions: each OTP field accepts one digit; Resend is a navigable link.
- Images: `auth.auth.hero` at 390×360px.

### 140 — auth2 two-step verification
- Layout: compact centered card is approximately 450px wide. Logo is centered at the top; verification copy is centered while the six code fields and primary button span the content width.
- Elements: same verification copy, masked phone, six fields, `Verify My Account`, and `Didn't get the code? Resend` as 139.
- Interactions: OTP fields accept one digit; Resend is navigable.
- Images: no visible illustration slot in this compact state.

### 141 — error page
- Layout: blank page with centered utility stack; artwork is approximately 420×295px, followed by a 32px heading, 18px supporting copy, and compact blue button.
- Elements: `Opps!!!`; `This page you are looking for could not be found.`; `Go Back to Home`.
- Interactions: button routes to `/`.
- Images: `auth.utility.error` at 420×295px.

### 142 — maintenance page
- Layout: same centered utility stack as 141, with approximately 420×223px artwork.
- Elements: `Maintenance Mode!!!`; `Website is Under Construction. Check back later!`; `Go Back to Home`.
- Interactions: button routes to `/`.
- Images: `auth.utility.maintenance` at 420×223px.

### 143 — `/l1` error alias
- Layout: visually identical to 141 and uses the same error page component.
- Elements: same `Opps!!!`, not-found copy, and home button.
- Interactions: button routes to `/`.
- Images: `auth.utility.error` at 420×295px.

## Components
| Component | File | Used on | Customise |
|---|---|---|---|
| `AuthShell` / `AuthBrand` / `AuthIllustration` | `components/AuthShell.tsx` | 136–140 | Card widths, decorative shapes, logo placement, and hero slot dimensions. |
| `LoginForm` | `components/LoginForm.tsx` | 136–137 | Social controls, labels, controlled credentials, and auth links. |
| Auth page compositions | `pages/AuthPages.tsx` | 136–140 | Per-page copy and wide/compact grid geometry. |
| Utility page composition | `pages/UtilityPages.tsx` | 141–143 | Artwork dimensions, utility text, and action spacing. |

## Customisation notes
Theme colors are referenced through MUI palette tokens only: `background.default`, `background.paper`, `primary`, `info`, `error`, `text`, and `divider`. Replace local files under `public/images/auth/` using the stable paths declared in `images.ts`; keep the rendered dimensions unchanged for screenshot fidelity. Wide/compact breakpoints are intentionally represented by separate routes because the reference URL captures are distinct template variants, while all controls remain keyboard-accessible and theme-compatible in dark mode and RTL.
