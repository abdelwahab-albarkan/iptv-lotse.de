# Deployment guide

The website is static. The folder `dist/` contains everything the server needs. There is no database, no server program and no login.

## 1. Before you publish

1. **Settle the name.** iptv-compass.de was not registered when this was researched. iptv-kompass.de and iptvkompass.de are live, and COMPASS is an existing IPTV product name. Have the name checked for trademark conflicts before you register the domain.
2. **Enter your details** in `site.config.mjs`:
   - `operator`: name, street, city and email are required for the Impressum. Add phone, representative, register and VAT ID if they apply to you.
   - `hosting`: name and address of your host, for the privacy policy.
   - `published`: the real launch date.
   - Leave `checked` as it is. It is the date shown as "Geprüft am" on the articles.
3. **Have the legal texts reviewed:** Impressum, privacy policy and the 16 pages listed in `docs/content-quality-audit.md`.
4. **Confirm the photos.** Seven pictures in `src/assets/fotos/` come from the folder `images germany`. Make sure you may use them. Several were made with AI, which the page "So arbeiten wir" states.
5. **Clear the film pictures.** The home page shows stills and posters from TMDB.
   - TMDB is free only for non-commercial use. As soon as the site is meant to earn money, for example through ads or affiliate links, you need a commercial licence from TMDB.
   - TMDB does not own the pictures. The rights belong to the studios. Ask your lawyer whether you may show them.
   - Read the [API terms of use](https://www.themoviedb.org/api-terms-of-use). They could not be opened automatically for this guide.
   - TMDB asks for its logo next to the notice. Download an approved one from the [logo page](https://www.themoviedb.org/about/logos-attribution), save it as `src/assets/tmdb.svg` and build again. It then appears by itself.
   - To publish without films, delete `content/data/filme.json` and build again. The home page then starts with the television.
6. **Read the articles.** They were drafted with AI. Start with the pages marked `High` in `docs/content-inventory.csv`.

## 2. Build and check

You need Node.js 20 or newer. Run these commands in the project folder, one after the other:

```powershell
npm install
```

```powershell
npm run build
```

```powershell
npm run check:launch
```

Only publish when the last command reports `0 Fehler`. It fails as long as operator or hosting details are missing.

Look at the result at http://localhost:4390:

```powershell
npm run dev
```

## 3. Choose a host

The privacy policy is written for a host that processes data on your behalf, without mentioning transfers outside the EU. A German or EU web host fits it as it is. With a US provider, the policy needs an additional section. In both cases, sign the data processing agreement (Art. 28 GDPR).

### Option A: classic web hosting with Apache

1. Connect by SFTP or open the file manager.
2. Upload the **contents** of `dist/` to the web root, often called `htdocs`, `html` or `public_html`.
3. Make sure the hidden file `.htaccess` is uploaded too. It sets the error page, HTTPS, the address without www, security headers and caching.
4. Turn on the TLS certificate in the control panel. Do this before you test, because `.htaccess` redirects every visit to HTTPS.

### Option B: Netlify or Cloudflare Pages

- Build command: `npm run build`
- Output folder: `dist`
- Node version: 20

`_headers` and `404.html` are recognised automatically. Set the redirect from www to the address without www in the provider's domain settings.

### Option C: your own server with nginx

```nginx
server {
    listen 443 ssl;
    http2 on;
    server_name iptv-compass.de;
    root /var/www/iptv-compass/dist;
    index index.html;
    error_page 404 /404.html;

    # ssl_certificate and ssl_certificate_key go here

    gzip on;
    gzip_types text/css application/javascript application/json image/svg+xml application/xml;

    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    add_header Content-Security-Policy "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'" always;

    location / { try_files $uri $uri/ =404; }
}

server {
    listen 80;
    listen 443 ssl;
    server_name www.iptv-compass.de;
    # ssl_certificate and ssl_certificate_key go here
    return 301 https://iptv-compass.de$request_uri;
}

server {
    listen 80;
    server_name iptv-compass.de;
    return 301 https://iptv-compass.de$request_uri;
}
```

The nginx and Apache settings were not tried on a live server.

## 4. Right after publishing

- [ ] https://iptv-compass.de/ opens, and http and www redirect there
- [ ] An invented address such as `/gibt-es-nicht/` shows the error page **with status 404**
- [ ] `/sitemap.xml` and `/robots.txt` open
- [ ] The Impressum and privacy policy show your details
- [ ] Menu, search and a calculator work on your phone
- [ ] The site is verified in Google Search Console and `sitemap.xml` is submitted
- [ ] PageSpeed Insights checked for the home page, one guide and the comparison
- [ ] One article checked in the Rich Results Test

## 5. Keeping the site up to date

| When | What |
|---|---|
| Weekly | `npm run filme`, `npm run build`, `npm run check`, then upload. Films move between services often. The check warns after 7 days and fails after 150 days, because TMDB limits how long data may be kept |
| Monthly | `npm run check:links`, then repair or replace dead sources |
| Quarterly | Recheck prices on the pages marked `quarterly` in `docs/content-inventory.csv` |
| When laws or court rulings change | Update the pages in the area 800 and those on tenancy and cancellation |
| After six months | Use Search Console to decide which low-priority pages to expand, merge or remove |

To change an article, edit its file in `content/pages/`. If you really rechecked the facts, add `updated: 2027-03-01` (your date) to the header at the top of the file. The date appears on the page and in the sitemap. Then build, check and upload again.

If you remove or rename a page, set up a 301 redirect from the old address.

If you later add advertising, affiliate links or analytics, change the privacy policy and the sections on financing first. The site currently promises that there are none.

## 6. The TMDB access

The key and token are in `.env` on your computer. Only `npm run filme` reads them. They are not part of `dist/`, and `npm run check` fails if they ever appear there. Do not upload `.env` to the web server or a public repository. If it gets out, create a new key in your TMDB account.

## 7. Going back

Keep a copy of the last working `dist/` folder. If something goes wrong, upload it again.
