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
- `biloxi/`, `tucson/` and `watershed-response/` are bilingual project pages
  linked from the home cards. Tucson's interactive threshold counts and IDF
  readout use aggregate results; the watershed case shows processed figures
  and separates observed records from estimated AET/baseflow and a conceptual
  soil-model experiment.
- Figures show processed results; raw field data are not included. Project
  descriptions retain technical caveats and external data attributions.
- This site does not link to project repositories. Review each repository's
  visibility and documentation before adding a link.
- Deploy this directory as the root of a GitHub Pages repository. Do not publish
  the parent career-management folder, which contains private context.

No complete end-to-end reproduction of the scientific workflows is implied by
this presentation. See the individual project documentation when made public.
