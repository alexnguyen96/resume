# Portfolio

Personal portfolio: research, open-source work, publications and experience.
Live at **https://alexnguyen96.github.io/resume/**

It is a plain static site: one HTML page, one stylesheet, one small script, no build step
and no external requests (no fonts, analytics or trackers).

```
index.html            all page content
assets/css/style.css  styles (light and dark themes)
assets/js/main.js     theme toggle and nav highlight (optional; the page works without it)
assets/img/           figures, resized for the web
assets/fonts/         Inter (self-hosted, SIL Open Font License, see OFL.txt)
.nojekyll             tells GitHub Pages to serve the files as they are
```

## Edit

Change the text in `index.html`. Each section is marked with a comment banner
(`HERO`, `RESEARCH`, `OPEN SOURCE`, `PUBLICATIONS`, `EXPERIENCE`, `SKILLS + EDUCATION`).
Colours and sizes are CSS variables at the top of `style.css` (light first, then dark).

Preview locally:

```bash
python3 -m http.server 8000   # then open http://localhost:8000
```

## Publish

GitHub repo → **Settings → Pages → Build and deployment**:
Source = *Deploy from a branch*, Branch = `main`, folder = `/ (root)`.
Every push to `main` then updates the site within a minute or two.

## Credits

Text and figures © Alex Nguyen. The COSMOS figures come from the open-access paper in the
*International Journal of Applied Earth Observation and Geoinformation* (2025); the ISDNet and FCtL
panels in the Inria comparison are from Guo et al. (2022).
