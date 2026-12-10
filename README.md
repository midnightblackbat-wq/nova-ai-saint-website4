# Nova AI — SAINT Platform Website

A complete, independently hostable multi-page website for **Nova AI** and its **SAINT** platform
(*Safe. Accessible. Intelligent. Natural. Technology.*).

No build step. No framework. No paid API. Plain HTML, CSS and JavaScript — deployable to
Cloudflare Pages, Netlify, GitHub Pages, S3, or any static web server.

---

## 1. Pages

| File | Purpose |
|---|---|
| `index.html` | Home — positioning, platform pillars, architecture teaser, applications, validation, investor CTA |
| `saint.html` | The SAINT platform — definition, seven capability areas, the loop, simulated vs. future |
| `technology.html` | Architecture — interactive five-stage diagram, design principles, operating modes, engineering status |
| `validation.html` | Development journey, validation scope, product refinement, recognition, pilot objectives |
| `about.html` | Company story, commitments, founder section, how the company works |
| `investors.html` | Opportunity, platform vision, roadmap, applications, engagement, briefing request |
| `contact.html` | Contact form with investor / partnership / technology / general routing, plus FAQ |
| `privacy.html` | Privacy Policy |
| `terms.html` | Terms of Use |
| `404.html` | Not-found page |

Supporting files: `robots.txt`, `sitemap.xml`, `_headers`, `_redirects` (Cloudflare Pages),
`netlify.toml` (Netlify).

---

## 2. Deploying

### Cloudflare Pages (recommended)

**Option A — Git integration**
1. Push this folder to a GitHub/GitLab repository.
2. Dashboard → **Workers & Pages** → **Create application** → **Pages** → **Import an existing Git repository**.
3. Build command: `exit 0` · Build output directory: `/` (repository root).
4. Deploy.

**Option B — Direct upload (no Git)**
```bash
npx wrangler pages deploy . --project-name nova-ai
```

**Custom domain**
Dashboard → your Pages project → **Custom domains** → **Set up a domain**.
- For a subdomain (`www`, `site`), add the CNAME that Pages shows you.
- For an apex domain (`nova-ai.tech`), the domain must be a zone on the same Cloudflare account;
  point the nameservers to Cloudflare and Pages creates the record for you.

`_headers` and `_redirects` are picked up automatically by Cloudflare Pages.

### Netlify

Drag the folder onto Netlify, or connect the repository. `netlify.toml` sets
`publish = "."` and `command = "exit 0"`. Custom domains are configured under
**Domain management**.

### Any other host

Upload the folder as-is. The only requirement is that the server serves `404.html` for
unmatched paths and that `/assets/` is served from the site root.

---

## 3. Contact form — how it works

The form is connected to Nova AI's Cloudflare Worker at `https://contact-api.novaaisaint.tech/submit`, which validates submissions and sends them to the verified `contact@novaaisaint.tech` address. The frontend only displays success when the Worker confirms acceptance. If delivery fails, visitors are directed to email the address directly.

The JavaScript still supports Netlify Forms and a pre-filled email fallback for alternate hosting:

1. **Configured form backend** — if the `<form>` has a non-empty `data-endpoint`, the form POSTs
   JSON to that URL. This is the recommended production setup.
2. **Netlify Forms** — if the site is served from a `*.netlify.app` hostname, the form submits to
   Netlify Forms automatically (the `data-netlify="true"` attribute and hidden `form-name` input are
   already in place). Submissions appear in the Netlify dashboard.
3. **Email fallback** — otherwise, the browser opens a pre-filled email draft addressed to the
   address in `data-email`, with all fields composed into the subject and body.

### To enable a real backend (recommended)

Pick any free form service, for example Formspree:

1. Create a form at <https://formspree.io> and copy the endpoint (e.g. `https://formspree.io/f/xxxxxxx`).
2. In `contact.html`, set:
   ```html
   <form ... data-endpoint="https://formspree.io/f/xxxxxxx" data-email="you@yourdomain.tech">
   ```
3. If you use a different provider, add its origin to `connect-src` and `form-action` in
   `_headers` (the Content-Security-Policy), or remove the CSP line.

### To change the contact address

The current contact address is `contact@novaaisaint.tech`. It appears in:
- `contact.html` (form endpoint, `data-email` attribute, direct email card and mailto link)
- `privacy.html` and `terms.html` (contact sections)

---

## 4. Customising

### Brand tokens

All colour, typography, spacing and radius values live in the `:root` block at the top of
`assets/css/style.css`. Changing `--blue`, `--ink-900` and `--font-display` re-skins the entire site.

### Navigation and footer

The header and footer markup is repeated in each page (no build step, so no includes). To change a
nav item, update it in all nine HTML files. Each page's own link carries `aria-current="page"`.

### Domain references

`https://nova-ai.tech` appears in:
- `<link rel="canonical">` and Open Graph tags in each page's `<head>`
- `sitemap.xml`
- `robots.txt`

Replace these with your final domain before going live.

### Content accuracy

The site deliberately separates **what is simulated** from **what production requires**. Figures
relating to prototype validation (~14,000 participants) and recognition awards are labelled as
reported by Nova AI and not independently audited. If those figures change, update:
- `index.html` (validation teaser + stats)
- `validation.html` (headline stats and journey)
- `investors.html` (current position)
- `about.html` (at-a-glance list)

---

## 5. Accessibility and performance

- Semantic landmarks, skip link, visible focus states, `aria-current` on navigation.
- Form fields have associated labels, `aria-required`, `aria-invalid` and `role="alert"` error slots.
- The architecture diagram is a keyboard-operable tablist (arrow keys, Enter/Space).
- All motion is disabled under `prefers-reduced-motion`.
- No JavaScript is required to read any page; JS only enhances navigation, reveal animations,
  the diagram and the form.
- Fonts load from Google Fonts with full system-font fallbacks; the site renders correctly offline.

---

## 6. Licence and ownership

All content, copy and design in this repository were produced for Nova AI. You own the source and
may host it anywhere. The Nova AI and SAINT names and marks belong to Nova AI.
