# Soundous Talha — Portfolio

Single-page personal portfolio for CS3081 Artificial Intelligence (Effat University), built following Dr. Naila Marir's *Student Portfolio Tutorial*: plain HTML, CSS and JavaScript, hosted on GitHub Pages. No build step and no frameworks.

## Structure

```
index.html              The page: hero, about (with experience and recognition), academic journey, skills, project gallery, certificates, contact
css/style.css           All styles; colors and fonts are variables at the top (dark theme just below)
js/projects.js          Project content: cards and case studies
js/certificates.js      Certificate gallery content
js/script.js            Menu, theme, skills and code card, project gallery and case studies, certificate gallery, contact
images/projects/        Project screenshots (WebP)
images/certificates/    Certificate previews (WebP, personal codes removed)
fonts/                  Self-hosted Manrope (SIL Open Font License)
.nojekyll               Tells GitHub Pages to serve files as-is
```

## Common updates

**Hero artwork ("The Intelligence"):** an inline SVG in `index.html` (class `intelligence`). Its colors come from the `--art-*` variables in `css/style.css`; the orbit speed is the `orbit` animation (240s per turn). The ST letters are traced from Bodoni Moda (SIL Open Font License), so no extra font file is loaded.

**Academic journey:** in `index.html`, each `<li class="year">` in the Education section is one academic year and each `<div class="sem">` inside it is one semester. Move the class `now` (and `<em>In progress</em>`) to the current semester and `current` to its year. Only add a semester once it has started.

**Experience and recognition:** the `<section class="hl">` blocks at the end of the About section. Keep ongoing training in the "Ongoing training" block, separate from completed items.

**Show or hide a project:** in `js/projects.js`, only projects with `show: true` appear on the site. The other projects stay in the file for later; add `show: true` to publish one.

**Add a project:** copy an entry in `js/projects.js` (the comment at the top explains each field). Leave out anything you don't have; empty parts of the case study are hidden automatically.
- Screenshot: save it in `images/projects/<name>/` and set `cover: { src: '…', alt: '…' }` for the gallery card (any size works; it is shown at 16:10). Add `images: [{ src, alt, caption }, …]` for the screenshot carousel in the case study. Without a cover, the card shows a plain illustrated cover.
- New projects appear as new cards in the two-column gallery automatically, in the order of the list.
- `skills` lists the skill keys (the `data-skill` values in `index.html`) the project genuinely uses. Those skills become clickable in the Skills section.
- To link a course to a project, add `<button type="button" class="course-link" data-project="PROJECT-ID">Label</button>` to that course in `index.html`.

**Add a certificate:** export the certificate as an image and remove any personal codes. Save a ~1400 px and a ~640 px WebP in `images/certificates/`, then copy an entry in `js/certificates.js`. Add `verify` only when the issuer gives a verification URL.

## Preview locally

Use VS Code's Live Server (right-click `index.html` → *Open with Live Server*), or run `python -m http.server 8000` and open http://localhost:8000.

## Publishing (your current site stays live until you approve)

1. Create a new public repository named `portfolio-v2` and upload these files to the `main` branch.
2. In that repository: Settings → Pages → Branch: `main`, Folder: `/ (root)` → Save.
3. After 1–2 minutes, review it at `https://soundoustalha.github.io/portfolio-v2/`.
4. When you approve it, back up the old site (in the `soundoustalha.github.io` repository, create a branch called `old-portfolio`). Then replace the files on `main` with these, commit and push.
