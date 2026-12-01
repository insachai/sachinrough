# Golden Hour Studio — website

A static, five-page site for a property photo editing studio (home, services,
results, pricing, contact). Plain HTML, CSS and JavaScript built with Vite.
No framework, database, accounts or server code.

## Run it locally

```sh
npm install     # once
npm run dev     # http://localhost:5173
```

`npm run build` writes the finished site to `dist/`. Never edit `dist/` by hand —
it is wiped on every build and is not tracked in git.

Node 22 is pinned in `.nvmrc` and is what the host builds with.

## Where to edit

| What | Where |
| --- | --- |
| Business name, email, phone, WhatsApp, Instagram, hours | `src/main.js` — the `STUDIO` block at the top |
| Header/footer logo text | `src/main.js` — lines ~51–52 and ~96–97 |
| Browser tab titles and meta descriptions | the `<title>` / `<meta name="description">` lines at the top of each `.html` file |
| Prices and add-ons | `pricing.html`, plus the price table in `index.html` |
| Photos | `public/images/` — keep the `-before` / `-after` filenames and sizes |
| All body copy | the five `.html` files, plain text between tags |
| Colours, type, spacing | `src/style.css` |

The contact page also has the email and phone typed directly into
`contact.html` (the info panel), so change those there as well as in
`STUDIO`.

## Deploy: GitHub → Cloudflare Pages

Every push to `main` rebuilds and publishes the site automatically.

### 1. Put this folder on GitHub

```sh
git init
git add .
git commit -m "Golden Hour Studio site"
git branch -M main
git remote add origin https://github.com/YOURNAME/golden-hour-studio.git
git push -u origin main
```

### 2. Connect the repo in Cloudflare

Cloudflare dashboard → **Workers & Pages** → **Create application** →
**Pages** → **Connect to Git** → authorise GitHub → pick the repo.

### 3. Build settings

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm install && npm run build` |
| Build output directory | `dist` |
| Root directory | `/` (leave empty) |
| Node version | 22 (read from `.nvmrc`) |

Select **Save and Deploy**. The site goes live on
`https://<project-name>.pages.dev`.

The explicit `npm install` keeps the build on npm; the repo also carries a
`bun.lock`, and Cloudflare would otherwise choose Bun by default.

### 4. Updating

```sh
git add .
git commit -m "New photos"
git push
```

Cloudflare rebuilds in about 30 seconds. Pushing a branch or opening a pull
request gives a preview URL with that change before it reaches production.

### 5. Custom domain

Pages project → **Custom domains** → **Set up a domain**. If the domain is
already in the same Cloudflare account, DNS is added automatically; otherwise
point its nameservers at Cloudflare first. SSL is automatic.

A Git-connected Pages project cannot later be switched to drag-and-drop
uploads — the two are separate project types.

## Other files

- `deploy.json` and `worker/` are for the earlier Freebuff Sites deployment.
  Cloudflare Pages ignores both.
- `*.zip` bundles are git-ignored; build output is `dist/`.
