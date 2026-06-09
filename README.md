# AI Institute — University of Mississippi

A faculty workshop series on teaching, learning, and writing in the age of AI. Static website with a lightweight, self-certified badging system: attendees mark the sessions they attended and generate a printable **AI Institute Certificate**.

Created and led by **Marc Watkins**.

---

## What's inside

| File | Purpose |
|------|---------|
| `index.html` | Landing page — series intro, five session descriptions, and the progress tracker |
| `certificate.html` | Generates a printable / downloadable certificate with the attendee's name, date, and attended sessions |
| `assets/css/` | Styles (Ole Miss brand: Lyceum red + Oxford navy) |
| `assets/js/` | `data.js` (session content + progress storage), `site.js`, `certificate.js` |
| `assets/img/` | Workshop photography |

Progress is saved in the visitor's browser (`localStorage`) — no accounts, no server, no tracking.

---

## How to host it on GitHub Pages

1. **Create a repository** on GitHub (e.g. `ai-institute`).
2. **Upload these files** — keep the folder structure exactly as-is. The simplest way:
   - On the repo page, click **Add file → Upload files**, then drag in everything (`index.html`, `certificate.html`, and the `assets` folder).
   - Commit the changes.
3. **Turn on Pages:** go to **Settings → Pages**. Under *Build and deployment*, set **Source** to **Deploy from a branch**, choose the **`main`** branch and the **`/ (root)`** folder, and click **Save**.
4. Wait about a minute. Your site will be live at:
   `https://<your-username>.github.io/<repository-name>/`

That's it. All links and assets use relative paths, so it works from any subfolder.

> The included empty `.nojekyll` file tells GitHub Pages to serve the files as-is.

### Prefer the command line?

```bash
git init
git add .
git commit -m "AI Institute site"
git branch -M main
git remote add origin https://github.com/<your-username>/<repository-name>.git
git push -u origin main
```

Then enable Pages as in step 3 above.

---

## Editing the content

- **All page text is plain HTML** — the headline, intro, every session description, activity links, and tracker labels live directly in `index.html`. Edit them in the file, or click them in the editor preview to change them in place.
- **Session activity links** are normal `<a href="…" target="_blank">` tags inside each session's "Session materials" list in `index.html`.
- **The main photo** is `assets/img/workshop.jpg`. Replace it with your own image (keep the filename, or update the `src` in `index.html`). A roughly 3:2 landscape image works best.
- **Colors & fonts** are CSS variables at the top of `assets/css/styles.css`.
- **The signature line** on the certificate (name + title) is in `certificate.html`.
- If you **rename a session**, also update its title in `assets/js/data.js` so the certificate's session list matches. The `id` values there must stay unchanged — they link each homepage checkbox to the certificate.

---

## The certificate

Attendees check off sessions on the homepage, then open the certificate page, enter their name and date, and either **Print / Save as PDF** (choose *Landscape*) or **Download Image** (PNG). The certificate lists exactly the sessions they marked.

---

## AI disclosure

In the spirit of the transparency this Institute teaches: this website was **designed and built collaboratively with Anthropic's Claude.** Working from the workshop agenda and source materials, Marc Watkins directed the design through an iterative dialogue — prompting, reviewing each draft, requesting revisions, and making direct edits to the copy and layout across multiple rounds until the result reflected his intent. Claude generated the code and visual structure; the workshop content, voice, and final decisions are his. AI assisted the making, but a human remained the author. A disclosure label appears in the site footer.

---

© University of Mississippi · AI Institute · For educational use.
