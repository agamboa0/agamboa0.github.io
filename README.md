# Geoscience and engineering portfolio

Bilingual static portfolio for Alejandro Gamboa Ortiz. The website is intended
for GitHub Pages; it needs only a static web server and no build tools.

## Local preview

```sh
python -m http.server 8000
```

Open `http://localhost:8000/` from this directory. Change ES/EN using the
selector; `?lang=es` or `?lang=en` sets the initial language.

## Content and publication

- `content.js` contains the translated project narratives and limitations.
- `assets/` contains approved result figures and the current CVs. Published CVs
  contain the contact details visible in the documents.
- Figures show processed results; raw field data are not included. Project
  descriptions retain technical caveats and external data attributions.
- Project repositories are private as of the last check, so this site does not
  link to them. Add links only after their visibility has been reviewed.
- Deploy this directory as the root of a GitHub Pages repository. Do not publish
  the parent career-management folder, which contains private context.

No complete end-to-end reproduction of the scientific workflows is implied by
this presentation. See the individual project documentation when made public.
