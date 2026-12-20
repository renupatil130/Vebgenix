# Vebgenix

The company website runs on React, Vite and an Express enquiry API. This is the main Vebgenix project. The homepage includes the service orbit and project planner. The service menu also links to a comparison page at `/services/` and each service has a dedicated URL.

## Development

Use Node.js 22.12+ or 24 and npm. Run these commands in the project folder.

```sh
npm ci
npm run dev
```

Open the URL printed by Vite, typically http://localhost:5173. The dev server proxies /api to the local Express server at port 3001. The two processes can also run separately with `npm run dev:frontend` and `npm run dev:backend`.

## Share a preview

Run these commands in the project folder after `npm ci`. Both options build a separate static preview in `dist-share/` and print a link. Keep the computer awake and the command running. Press Ctrl+C in its terminal to stop sharing. Restart the command after source changes.

- **Same Wi-Fi** — Run `npm run share:lan`. If the PC has several private network addresses, choose the Wi-Fi IPv4 address with `npm run share:lan -- <IP>`. The server listens on that address on port 4173. Other devices need network access to that PC. Guest Wi-Fi isolation and Windows Firewall may block connections.
- **Internet via ngrok** — Set `NGROK_AUTHTOKEN` in your shell or in the ignored `.env.local` file using [your own account token](https://dashboard.ngrok.com/get-started/your-authtoken). To use a particular ngrok address, set `NGROK_DOMAIN` to the assigned hostname without `https://` or a path. Run `npm run share` and copy the printed HTTPS URL. Anyone with the URL can open the preview. No global ngrok installation is required. Keep the token private and out of variables prefixed with `VITE_`.

The preview serves public assets and the compiled site only. Its enquiry button opens an email draft in the visitor's mail app. The normal development and production builds use the enquiry API.

## Enquiry delivery

If port 3001 is occupied, set `PORT` in `.env` to an available port before starting the project. Both the API and the local Vite proxy use this value. Set `API_HOST=127.0.0.1` for a local-only API listener.

The Vercel function at `api/contact.js` and the local Express server use the same handler in `server/contact.js`. The public form posts to `/api/contact/` to match the site's trailing slash setting. A GET on the same route reports whether the required settings exist. It does not authenticate to the mail provider or send a message.

For Vercel, set the following in Project Settings → Environment Variables for **Production** and redeploy. For local delivery put them in an ignored `.env` file. Do not prefix mail settings with `VITE_`.

- Use the outgoing server shown by the sending mailbox for `SMTP_HOST`. For implicit TLS set `SMTP_PORT=465` and `SMTP_SECURE=true`. For STARTTLS use `SMTP_PORT=587` and `SMTP_SECURE=false`.
- Set `SMTP_USER` to the authorised sender email address. Store its app password in `SMTP_PASS` as a secret. Set `RECEIVER_EMAIL=contact@vebgenix.com`. Customer addresses are used only for Reply-To and the message body.
- Run `node --test tests/contact.test.mjs` to test without sending mail. An empty JSON POST must return 400. A valid submission returns 503 for missing configuration, 502 for a provider failure and 200 only after SMTP accepts a recipient. Check the inbox and spam folder separately. Function logs record provider error codes without message contents.
- If the server is unavailable, visitors can copy their details or open an email draft and press Send in their mail app. The site keeps no database or retry queue of enquiries.

## Build and deploy

1. Run `npm run lint` and `npm run build`. The JavaScript project has no TypeScript check configured.
2. Serve `dist/` as static files with directory indexes enabled. Use each page’s directory index and return a 404 for missing pages. The Vercel configuration redirects explicit `index.html` paths to their trailing-slash URLs. `npm run preview` previews the production bundle locally.
3. Vercel deploys the function from the repository root alongside the Vite build. For other hosts, run `node server.js` with the mail settings and proxy `/api/contact/` to it. For split hosting, configure `VITE_API_BASE_URL`, the server's `FRONTEND_ORIGIN` and the appropriate CSP connect source.
4. The public URL used in the metadata, sitemap and robots file is https://www.vebgenix.com. The local preview does not publish to this domain.

## Search and sharing

- Edit the homepage title, description and agency details in `scripts/seo.mjs`. The initial HTML and interactive FAQ use the same answers in `src/faq.js`. Keep the public Google verification tag in `index.html`.
- Edit services in `scripts/service-pages.data.mjs`. Run `npm run pages` to regenerate the overview, service pages and sitemap for development. Commit these outputs with their source. The build also regenerates them before bundling.
- Run `npm run seo:check` after a build to check the HTML in `dist/`. This runs automatically on production builds. It checks unique titles and summaries, canonical URLs, social tags, structured data, FAQ text, sitemap coverage, linked files and internal anchors.
- For indexing reports, use the verified property in [Google Search Console](https://search.google.com/search-console). Check [sitemap.xml](https://www.vebgenix.com/sitemap.xml) under Sitemaps and inspect the homepage, /services/ and each service URL. Compare search clicks and impressions by query and landing page after publication. Account access is separate from the public verification tag. Search Console is independent of visitor analytics.

## Policies and support

- The four public documents live in `privacy-policy/`, `terms-and-conditions/`, `cookie-policy/` and `accessibility/`. Edit each folder’s HTML fragment directly. Vite uses `scripts/sitePages.js` to wrap it in a shared, printable document at development and build time. The articles work without JavaScript.
- Page titles, links and summaries are in `src/policies.js`. If the links change, run `npm run pages` to update service footers and the sitemap. Keep the revision date in the template current. The enquiry notice opens a separate tab so the draft stays in place.
- Before publishing, confirm the business identity and privacy contact, hosting and mail providers, log and email retention, and project terms with the owner and legal adviser. Check the deployed host for cookies, injected scripts and third-party services. Revisit the notices and consent controls before changing analytics or adding advertising or embedded tools.
- Selecting light mode stores only the theme under `vebgenix-theme` in per-tab session storage. Dark mode clears this key. Storage failure leaves the current page usable.

## Optional Google Analytics

The public GA4 stream ID is `G-XJ55RDJYWL`. Only production builds served from `https://www.vebgenix.com` can load the tag. Development, share previews, Vercel preview hosts and the separate ERP portal are excluded. The browser loads gtag.js after affirmative consent. Keep advertising consent denied. The analytics preference is stored locally for 180 days. Visitors can reopen Cookie settings in every footer, and declining clears this site's analytics cookies.

- `src/analytics.js` provides the consent logic, page and contact events. Configure the public measurement ID only there. Keep the cookie names in the policy in sync. The Vercel content security policy permits the Google script and measurement endpoints.
- Page views use the canonical URL. We send the referring origin and omit raw query strings, fragments and enquiry fields from our custom events. All browser-based measurement is subject to visitor choices and content blockers.
- Service detail views and homepage accordion selections use `view_service` and `select_service` with the public service slug. Contact links use `phone_click`, `email_click` and `whatsapp_click`. These count clicks, not completed conversations.
- The contact form sends `generate_lead` only after the contact endpoint reports success. Use this event in GA4 for confirmed enquiries. Generic form interactions from Enhanced Measurement can include failed attempts.
- The public demo sends `erp_demo_start` once per playback and `erp_demo_complete` on reaching the end. `erp_portal_click` counts links to the ERP.
- To verify on the live site, open a fresh browser profile, confirm there are no Google Analytics requests until opt-in, then choose **Allow cookies**. Check the stream ID on the page view in DevTools and confirm receipt in the property's Realtime report. Decline via Cookie settings and verify analytics stops across tabs. Avoid sending test enquiries to the production mailbox.

## Content and motion

- `src/components/ErpLink.jsx` links the featured application, Educational ERP catalogue entry and footer to [app.vebgenix.com](https://app.vebgenix.com/). The video demo stays on the company site.

- Edit the six agency services in `src/services.js` and their enquiry names in `src/enquiry.js`. The navbar, service rows, footer and enquiry field share the same service IDs. Keep their URLs aligned with the slugs in `scripts/service-pages.data.mjs`.
- The project planner uses `src/projectPlans.js` to pair each service with goals and deliverables or integrations. Both the planner and the enquiry form use `src/components/Dropdown.jsx`.
- Restart the enquiry API when changing the allowed service IDs. The FAQ topics and answers live in `src/faq.js`. The question buttons in `src/components/FAQ.jsx` open independently, and answers stay open when visitors switch topics.

- The hero uses a locally generated React Three Fiber model with custom geometry and shaders inspired by the LINKWORKS reference. It requires no remote film or model. Drag the rings or focus them and use the arrow keys. **Align** brings the bands into a single plane and **Release** restores their individual rotations.
- Rendering pauses outside the viewport and when the document is hidden. CSS rings cover unavailable WebGL. **Pause** stops continuous motion. Reduced motion keeps the page readable without character scrambling or ambient loops.
- `src/components/ServiceOrbit.jsx` links the icons to the service list. `TextDecode.jsx` animates the hero, service names and section headings with GSAP.
- The Work section (`#work`) uses the supplied silent 44-second web export and poster in `public/media/`. Playback is user initiated. Keep byte-range support enabled on the static host for seeking. Chapter times and text descriptions live in `src/components/ProductFilm.jsx`. The three interactive design concepts remain at `#concepts`.
- `src/appTypes.js` contains example project scopes grouped by industry for `#apps`. Each example opens a details dialog and can prepare a brief. Technology suggestions illustrate possible choices for a future build. The overview at `#stack` lists tools by area.
- The planner (`#build`) visualises the chosen product, action and destination in `Workflow.jsx`. The animation is illustrative. No external integration is called. The draft remains local until the visitor submits the enquiry form.
- Fontsource packages serve Inter Tight, Newsreader and IBM Plex Mono locally. The header and footer use `public/logo-96.png` and social previews use `public/og-image.jpg`. The transparent 256 px `public/vebgenix-mark.png` is used for the splash, policy headers, video buffering and pending enquiries.
- The shared splash in `scripts/sitePages.js` shows only the Vebgenix symbol. The homepage intro in `src/brand.css` and `src/splash.js` runs for 2.5 seconds including a 700 ms crossfade. The symbol fades out over the first 400 ms of that transition. Keyboard input, scrolling, tapping, fragment links and reduced motion skip the timed entrance. Fast document visits skip the overlay. A CSS fallback exposes the page if scripts fail to start.
- The header, hero and headline enter as the splash fades. The CSS rings remain visible while the 3D code loads. Interactive controls become available with the first rendered frame.
- Both themes open on Midnight Navy (`#08111F`). The splash uses the original transparent symbol as a mask for one soft highlight in `src/brand.css`. The header and footer logos retain their original finish.
- The Vebgenix name appears letter by letter on page load. After the entrance, only the icon flips sideways on scroll and mouse hover. Scrolling up reverses the turn. Both effects respect the site pause control and reduced-motion preferences.

## Release checks

1. Open `/#work` directly, start the demo from the poster, seek to a different chapter, then pause it. Check sample data and the written description.
2. In `/#apps`, filter by industry, open a card, dismiss it with Escape and verify keyboard focus returns to the card. Start a brief and verify the service and editable features on the contact form.
3. In `/#build`, change all three controls and verify the diagram and draft agree. Select “No integration yet” and check that the draft omits the external service.
4. Repeat on a narrow screen and with reduced motion. Check both themes and the menu. Verify live mail delivery only on a configured server.
5. Follow all four footer links, refresh each page and verify the title, active link, contact information and Home button. Switch themes, check the privacy notice from an unfinished enquiry and confirm that the original tab retains the draft. Test a direct policy visit with JavaScript disabled.
