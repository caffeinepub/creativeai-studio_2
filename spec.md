# CreativeAI Studio

## Current State
New project. Empty Motoko backend with default scaffold. No frontend implemented.

## Requested Changes (Diff)

### Add
- User authentication (login/signup with Internet Identity via authorization component)
- Dashboard page: shows user's generation history, quick-access tools
- Text-to-Image generation tool: user enters a prompt, simulated AI generation with mock results, download option
- Text-to-Video generation tool: user enters a prompt, simulated AI generation with mock results, download option
- Gallery page: shows all generated content (images and videos) with download buttons
- Pricing Plans page: Free, Pro, Creator tiers with feature comparison
- Navigation: sidebar on dashboard, top nav on landing page
- Landing page: hero section, features, how-it-works, pricing CTA
- Generation history stored per user in backend
- Download functionality for generated content

### Modify
- Nothing (new project)

### Remove
- Nothing

## Implementation Plan
1. Backend: user auth (authorization component), store generation history (prompt, type image/video, result URL, timestamp) per user, CRUD for generations
2. Frontend: Landing page with hero + features + pricing CTA; Auth/login flow; Dashboard with sidebar; Image generation tool page; Video generation tool page; Gallery page; Pricing page
3. Mock AI generation: use placeholder image/video services for demo outputs since real AI APIs are not available
4. Download: anchor tag download for generated content URLs
