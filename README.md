# SofticHub — Website

Premium dark-theme website for **SofticHub** (AI, SaaS products & technology).

```
Next.js frontend  ──►  Django REST API  ──►  SMTP email to you
   (frontend/)            (backend/)
```

| Layer    | Stack                                                                 |
| -------- | --------------------------------------------------------------------- |
| Frontend | Next.js 16 (App Router), React, TypeScript, Tailwind CSS 4, Framer Motion, Lucide |
| Backend  | Python, Django 6, Django REST Framework, django-cors-headers          |
| Database | SQLite (default) — switch to PostgreSQL by setting `DATABASE_URL`     |

Pages: **Home** `/` · **About Us** `/about` · **Services** `/services` · **Contact Us** `/contact`

> Nothing in this repository is deployed. You manage hosting yourself.

---

## 1. Run the backend (Django)

Requires Python 3.11+.

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate            # Windows: .venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env                 # then edit .env (see "Configure SMTP" below)

python manage.py migrate             # creates db.sqlite3 + the contact table
python manage.py runserver 8000      # API at http://localhost:8000
```

Check it is alive: <http://localhost:8000/api/health/> → `{"status":"ok"}`

Run the automated tests (12 tests: validation, sanitising, honeypot, rate limit, SMTP failure handling, CORS):

```bash
python manage.py test
```

## 2. Run the frontend (Next.js)

Requires Node.js 20+.

```bash
cd frontend
npm install
cp .env.example .env.local           # defaults already point at http://localhost:8000
npm run dev                          # http://localhost:3000
```

Production check: `npm run build && npm start`.

Open <http://localhost:3000>. Start the backend first if you want to test the contact form.

---

## 3. Configure SMTP (so you receive inquiries)

Edit `backend/.env`:

```env
EMAIL_HOST=smtp.your-provider.com
EMAIL_PORT=587
EMAIL_HOST_USER=your-smtp-username
EMAIL_HOST_PASSWORD=your-smtp-password-or-app-password
EMAIL_USE_TLS=True
DEFAULT_FROM_EMAIL="SofticHub <no-reply@yourdomain.com>"
CONTACT_RECEIVER_EMAIL=you@yourdomain.com     # the inbox that receives every inquiry
```

Credentials live **only** in the backend environment — they are never sent to the browser.
Restart `runserver` after changing `.env`.

Provider tips: Gmail needs an *App Password* (2-step verification on); SendGrid / Mailgun / Amazon SES / Zoho
all work with the same variables.

### What happens when SMTP is **not** configured

The site never pretends an email was sent. If `EMAIL_HOST`, `DEFAULT_FROM_EMAIL` or
`CONTACT_RECEIVER_EMAIL` is missing, the API stores the inquiry in the database and answers
`503 {"code": "email_not_configured"}`; the form then shows an error and your direct email address.
The same applies if the SMTP server rejects the message (`email_delivery_failed`).

## 4. Test the contact form

1. Start backend and frontend (steps 1 & 2).
2. Go to <http://localhost:3000/contact>, fill in the form, press **Send Message**.
3. With real SMTP credentials you should receive an email titled
   `[SofticHub] New inquiry from <name> — <service>`. Hitting **Reply** writes to the visitor
   (their address is set as `Reply-To`).

**Test without real SMTP** (nothing is delivered — local development only). Add to `backend/.env`:

```env
CONTACT_RECEIVER_EMAIL=you@example.com
DEFAULT_FROM_EMAIL=no-reply@example.com
# print emails in the terminal running runserver:
EMAIL_BACKEND=django.core.mail.backends.console.EmailBackend
# …or write them to backend/sent_emails/:
# EMAIL_BACKEND=django.core.mail.backends.filebased.EmailBackend
```

**Test the API directly:**

```bash
curl -X POST http://localhost:8000/api/contact/ \
  -H "Content-Type: application/json" \
  -d '{"name":"Ada Lovelace","email":"ada@example.com","service":"ai-automation","message":"We want to automate invoice processing."}'
```

| Status | Meaning |
| ------ | ------- |
| `201`  | `{"success": true, ...}` — stored and emailed |
| `400`  | `{"code":"validation_error","errors":{field:[...]}}` |
| `429`  | `{"code":"rate_limited"}` — default 3/min and 10/hour per IP |
| `503`  | `email_not_configured` or `email_delivery_failed` (inquiry still saved) |

Every valid inquiry is also saved in the `ContactSubmission` table (`backend/db.sqlite3`) with its email status,
so a message is never lost if SMTP is down.

### Built-in protection

Server-side validation of every field · HTML stripped & control characters removed · header-injection safe ·
hidden honeypot field · per-IP throttling · max 3 links per message · CORS limited to `CORS_ALLOWED_ORIGINS`.

---

## 5. Database & migrations

```bash
python manage.py makemigrations      # after changing models
python manage.py migrate             # apply migrations
```

Move to PostgreSQL later — no code changes:

```bash
pip install "psycopg[binary]"
# backend/.env
DATABASE_URL=postgres://user:password@localhost:5432/softichub
python manage.py migrate
```

---

## 6. Customising content

| What | Where |
| ---- | ----- |
| Company name, contact email/phone/location, social links | `frontend/src/config/site.ts` (email also via `NEXT_PUBLIC_CONTACT_EMAIL`) |
| Services text, capabilities and benefits | `frontend/src/config/services.ts` |
| Home sections (capabilities, process, reasons) | `frontend/src/config/home.ts` |
| About page (principles, innovation steps, tech) | `frontend/src/config/about.ts` |
| Form dropdown options | `frontend/src/config/contact.ts` **and** `backend/contact/choices.py` (keep in sync) |
| Colours & typography | `frontend/src/app/globals.css` (`@theme`) |
| Logos | `frontend/public/logos/` |

> **Placeholders to replace before launch:** the contact email (`hello@softichub.com`), phone number,
> location and the four social links are placeholders.

### Brand

Deep Dark `#141223` · Purple `#7D33FF` · White `#FFFFFF`. All other tones are tints/shades of these.
The logo files in `public/logos/` are exported from your supplied artwork, unmodified in shape and proportion:
`softichub-logo-on-dark.png` (white lettering, used across the dark site) and `softichub-logo-on-light.png`.
`softichub-icon.png` / `app/icon.png` use the logo's symbol alone as favicon.

---

## 7. Project structure

```
softichub/
├── frontend/
│   ├── public/{logos,images,icons}
│   └── src/
│       ├── app/            # layout, globals.css, pages: /, about, services, contact (+ 404, error, sitemap, robots)
│       ├── components/
│       │   ├── layout/     # Header, Navigation, MobileMenu, Footer, PageTransition
│       │   ├── sections/   # home/, about/, services/, contact/ + ProcessSection, CTASection
│       │   ├── ui/         # Button, SectionHeading, ServiceCard, Reveal, TextReveal, form controls…
│       │   ├── visuals/    # HeroVisual, ProductShowcase, StackVisual, service/* illustrations
│       │   └── forms/      # ContactForm
│       ├── config/         # site, services, home, about, contact content
│       ├── hooks/          # useContactForm
│       ├── lib/            # api.ts (Django client), validation.ts, utils.ts
│       └── types/
├── backend/
│   ├── config/             # settings, urls, wsgi/asgi
│   └── contact/            # models, serializers, views, urls, services (email), sanitizers, throttles, tests, templates/
├── .gitignore
└── README.md
```

## 8. Notes

* **Next.js 16** is used with *Cache Components* enabled (the scaffold default). All four pages prerender statically.
* Animations use Framer Motion, respect `prefers-reduced-motion`, and content stays visible without JavaScript.
* In production set `DJANGO_DEBUG=False`, a strong `DJANGO_SECRET_KEY`, `DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`
  (your real site origin), `NEXT_PUBLIC_API_URL` and `NEXT_PUBLIC_SITE_URL`. Behind a proxy, set `DRF_NUM_PROXIES`
  so rate limiting sees real client IPs. Rate-limit counters use Django's cache — use a shared cache (e.g. Redis)
  if you run several workers.
