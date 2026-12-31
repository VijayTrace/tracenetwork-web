# Trace website – Template 8 (Isometric Blueprint)

Node.js website with a public frontend, a backend API and a full admin panel with login.

- **Frontend:** Template 8 design, server-rendered with EJS (fast, SEO-friendly), animated SVG illustrations, mega menu, hero slider, Zoho Solutions page, contact forms, chatbot and WhatsApp button.
- **Backend:** Express API, enquiry form handling with validation, rate limiting and spam honeypot, optional email notifications.
- **Admin panel:** `/admin` – login, dashboard, enquiries inbox (status, notes, CSV export), every section of the website editable, image uploads, users & roles, password change, content backup.
- **Database:** a JSON file (`data/db.json`) – no database server to install. Uploaded images go to `data/uploads/`.

---

## 1. Requirements

- Node.js **18 or newer** (`node -v`)

## 2. Install and run

```bash
cd trace-website
npm install
cp .env.example .env        # Windows: copy .env.example .env
# open .env and set ADMIN_EMAIL / ADMIN_PASSWORD
npm start
```

- Website: http://localhost:3000
- Admin: http://localhost:3000/admin

On the very first start the database is created with the Template 8 content and the admin account from `.env`.
If `ADMIN_PASSWORD` is empty, a random password is printed once in the console.

Forgot the password? On the server run:

```bash
npm run reset-admin -- admin@tracenetwork.in NewPassword123
```

## 3. What you fill in from the admin panel

Fields marked with a red **\*** are mandatory; the admin will not save until they are filled.

| Admin section | What it controls |
|---|---|
| **Site settings › General** | Company name, legal name, tagline, header logo, footer logo, favicon |
| **Site settings › Contact** | Email, phone, WhatsApp number, address, Google Maps link / embed, office hours |
| **Site settings › Company** | Company profile, years / clients / since figures, footer text |
| **Site settings › Homepage** | Section headings, marketplace link, show/hide Zoho page and chatbot |
| **Site settings › Zoho page** | Zoho hero title and text, section headings |
| **Site settings › Page text** | Headings and intros for why us, case studies, careers and events |
| **Site settings › Social** | Facebook, LinkedIn, YouTube, Instagram, X links |
| **Site settings › SEO** | Homepage title and meta description |
| Google title / description, Page main heading (on each solution, service, AI item and post) | Overrides the built-in search text in `src/seo-content.js` |
| **Site settings › Legal pages** | Privacy policy, terms & conditions |
| **Site settings › Notifications** | Email address that receives new enquiries |
| Hero slides | Rotating headlines at the top of the homepage |
| Solutions / Services / AI Solutions | Cards, menus, footer links and their own detail pages (`/solutions/...`) |
| Why choose us, Industries | Company section |
| Case studies, Awards, Careers | `/case-studies`, `/awards` (awards and team certifications, split by Type; the switch in the Case studies, Awards and Careers lists shows or hides an entry), `/careers` |
| Technology partners | Partner grid (upload logos; the switch in the list shows or hides a partner) |
| Certification & training | Training cards, detail pop-ups and certificate photos; the switch on a card shows or hides it |
| Events, blogs & news | Homepage tabs, `/insights` and each post page |
| Zoho services / applications / why / process | Everything on `/zoho` |
| Chatbot answers | Keyword → reply rules for the chat widget |
| Enquiries | All form submissions: status, internal notes, CSV export |
| Users | Add admins / editors, reset passwords, disable accounts |

Every item has a **Published** switch and ↑ ↓ arrows to change the order shown on the website.

## 4. Email notifications (optional)

Fill in the `SMTP_*` values in `.env` (e.g. Zoho Mail, Microsoft 365 or Gmail SMTP) and set
*Site settings › Notifications*. Every new enquiry is then emailed to that address. Enquiries are always stored in the admin even without email.

## 5. Deploying to a server

```bash
npm install --omit=dev
NODE_ENV=production PORT=3000 TRUST_PROXY=1 node server.js
```

Keep it running with PM2:

```bash
npm install -g pm2
pm2 start ecosystem.config.js
pm2 save && pm2 startup
```

Put Nginx (or any reverse proxy) with HTTPS in front of port 3000. In production, admin cookies are only sent over HTTPS.

**Back up the `data/` folder** – it holds the database, uploaded images and the login secret. The admin panel also has *Download backup* (content only, no passwords).

Docker is also supported: `docker build -t trace-website . && docker run -p 3000:3000 -v $(pwd)/data:/app/data --env-file .env trace-website`

## 6. Project structure

```
server.js              App entry: security headers, routes, first admin
src/config.js          Environment settings
src/db.js              JSON-file database (atomic writes + hourly backup)
src/schema.js          Content model – the admin builds its forms from this file
src/seed.js            Starting content (Template 8)
src/auth.js            Login tokens (JWT in httpOnly cookie), bcrypt passwords
src/routes/public.js   Website pages, sitemap.xml, robots.txt
src/seo-content.js     Keywords, titles, descriptions, headings and service text per page
src/faqs.js            Questions and answers above the footer (homepage, service pages, Zoho page)
src/seo.js             Page tags and structured data (JSON-LD)
src/redirects.js       301 redirects from the previous tracenetwork.in addresses
src/routes/api.js      Enquiry form API
src/routes/admin.js    Admin API (settings, content, uploads, enquiries, users)
views/                 EJS page templates (Template 8)
public/css, public/js  Site styles, illustrations (art.js), behaviour (site.js), animations (motion.js; settings are the --mo-* values at the top of site.css)
admin/                 Admin panel (login page + single page app)
data/                  Created on first run: db.json, uploads/
```

**Adding a new field:** add it to the right collection in `src/schema.js` – it appears in the admin automatically – then print it in the matching file in `views/`.

## 7. Security notes

- Passwords hashed with bcrypt; login rate-limited (8 attempts / 15 min); sessions expire after 8 hours.
- Admin API requires a same-origin header (CSRF protection) and `SameSite=Strict` cookies.
- Content Security Policy, Helmet headers, escaped output everywhere, image-only uploads (5 MB, SVGs with scripts rejected).
- Enquiry form: server-side validation, honeypot field, rate limit (10 / 15 min per IP).
- Change the default admin password after the first sign-in (the admin prompts for it).

## Navigation on Solutions, Services and AI Solutions pages

- Shared config: `src/navigation.js` (sections, side menu cards, page tabs). Page names, icons, links and order come from Admin > Solutions / Services, so a page added there appears in the header menu, side menu, breadcrumb and sitemap.
- Components in `views/partials/`: `breadcrumb.ejs`, `side-menu.ejs`, `page-tabs.ejs` (with `tab-bar.ejs`, also used by the Zoho departments). `section-open.ejs` / `section-close.ejs` are the shared layout. The side menu shows only where `SIDE_CARDS` lists the section (now: none, it is switched off).
- Behaviour: `public/js/page-nav.js`. The tab bar is left out when a page has content for fewer than 3 tabs.
- Breadcrumb structured data uses `SITE_URL` from `.env`. Set it to the live domain when publishing.
