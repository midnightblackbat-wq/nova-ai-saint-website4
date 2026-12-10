# Nova AI — SAINT Platform Website

The official Nova AI website for **SAINT** (*Safe. Accessible. Intelligent. Natural. Technology.*).

This is a static, multi-page website built with plain HTML, CSS and JavaScript. It has no build step and no frontend framework.

## Website

Production domain: **https://novaaisaint.tech/**

## Pages

| File | Purpose |
|---|---|
| `index.html` | Nova AI homepage |
| `saint.html` | SAINT platform overview |
| `technology.html` | Architecture and design principles |
| `validation.html` | Development and validation journey |
| `about.html` | About Nova AI |
| `investors.html` | Investor information |
| `contact.html` | Contact form and enquiry information |
| `privacy.html` | Privacy policy |
| `terms.html` | Terms of use |
| `404.html` | Not-found page |

Supporting files include `robots.txt`, `sitemap.xml`, `_headers` and `_redirects`.

## Hosting and contact form

The website is hosted on Cloudflare. The contact form submits to Nova AI's Cloudflare Worker:

`https://contact-api.novaaisaint.tech/submit`

The Worker validates submissions and sends accepted enquiries to `contact@novaaisaint.tech`. The frontend displays a success message only when the Worker confirms acceptance. If automatic submission is unavailable, the form provides a direct email fallback.

The Worker configuration, email binding and any credentials are managed separately in Cloudflare and must not be committed to this repository.

## External services

- **Google Fonts** provides the website typography, with system-font fallbacks.
- **Cloudflare** hosts the website and processes contact-form submissions.
- **Schema.org** provides the standard vocabulary used in the homepage's structured data.
- The sitemap uses the standard Sitemap XML namespace.

No advertising or analytics scripts are included in the website source.

## Content accuracy

The website distinguishes SAINT's current simulation-prototype status from future production capabilities. Descriptions of future functionality are design intent, not claims of a deployed production system.

Figures relating to prototype validation and recognition are presented as reported by Nova AI and are not independently audited.

## Accessibility and performance

- Semantic page structure and skip links.
- Visible keyboard focus states.
- Keyboard-operable architecture diagram.
- Reduced-motion support.
- JavaScript enhances navigation, page reveals, the architecture diagram and the contact form.
- Pages remain readable without JavaScript.

## Ownership

The website source and its content are maintained for Nova AI. The Nova AI and SAINT names and marks belong to Nova AI.
