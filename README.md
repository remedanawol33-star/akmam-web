# Akmam Charity Organization Website

## Step 1: Run it locally
1. Install VS Code (code.visualstudio.com).
2. File > Open Folder > choose this `akmam-website` folder.
3. Accept the prompt to install the recommended extensions (Live Server).
4. Right-click `index.html` > Open with Live Server. Edits refresh automatically.

## Step 2: Replace the placeholders
- `index.html`: search for "000" (impact figures), "to be added" (bank and Telebirr accounts, phone, email, address).
- `css/style.css`: brand colors are at the top (`--green`, `--gold`).
- `assets/`: add real photos here, then use them with `<img src="assets/photo.jpg" alt="...">`.
- `js/layout.js`: replace the generic Facebook, Instagram, Telegram and WhatsApp footer links with the organization's actual social URLs before launch.
- `js/data.js`: set `SITE.telegram` to the organization's Telegram channel username (without `@`) to activate the channel join button on news articles.
- Language switcher: English, Amharic and Afaan Oromo. Current translations cover key navigation and headings; have fluent speakers review and expand translations before public launch.

## Step 3: Publish (free)
Drag the folder onto netlify.com/drop, or use GitHub Pages or Cloudflare Pages.

## Next steps (roadmap)
- Step 4 (done): News page and one page per program. Edit `js/data.js` to change programs and posts.
- Step 5 (done, needs setup): Members, donations and admin panel with Supabase. See `SETUP-SUPABASE.md`.
- Step 6: Online payments (Telebirr, CBE Birr or Chapa) and reminders.

## Pages added in step 6
about.html, events.html, contact.html, privacy.html. Edit `SITE`, `ABOUT` and `EVENTS` in `js/data.js` (contact details, about text, team, events).

## Structure
index.html, css/style.css, js/main.js, assets/logo.png


## Light and dark mode
A sun/moon button in the header switches themes. The choice is saved in the browser; first-time visitors get their device setting. Colors live in `css/style.css` (search "Light / dark theme"). `js/theme-init.js` runs in each page head to avoid a flash of the wrong theme.
