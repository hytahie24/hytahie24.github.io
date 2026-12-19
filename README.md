# Mio Huynh — personal portfolio

Static site: plain HTML + Bootstrap 5.3 (CDN) + one stylesheet. No build step.

## Files
| File | What it is |
|---|---|
| `index.html` | Home: intro, project "floorplan", about |
| `resume.html` | Experience, research, education, skills, leadership |
| `projects.html` | Project details + summary table |
| `courses.html` | Courses table (CSC 2053 HW3 requirement) |
| `contact.html` | Email / LinkedIn / GitHub / resume links |
| `css/styles.css` | All custom styling. Colours are at the top in `:root`. |
| `js/scripts.js` | Updates the footer year |
| `assets/Mio_Huynh_Resume.pdf` | Resume download — replace this file to update it |

## Common edits
- **New resume:** overwrite `assets/Mio_Huynh_Resume.pdf` (keep the name).
- **New course:** copy a `<tr>` row in `courses.html`.
- **New project:** copy an `<article class="panel ...">` in `projects.html`, give it a new `id`,
  add a row to the table, and (optional) a block on the home page floorplan.
- **Colours:** change the hex values in `css/styles.css` `:root`.
- **Button colours:** `btn-cyan`, `btn-amber`, `btn-green`, `btn-violet`, `btn-coral`, `btn-ghost`.
- **Navigation:** the nav bar is copied in all five pages — edit each if you add a page.

## Deploy
- **GitHub Pages:** push to a repo named `hytahie24.github.io`, then Settings → Pages →
  Deploy from branch `main` / root. Site: https://hytahie24.github.io
- **Netlify (class submission):** Add new project → Import from Git → pick the same repo.
  Every `git push` redeploys both sites.

Layout originally based on Start Bootstrap "Personal" (MIT).
