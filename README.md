# Ruhui Liu · Academic website

A bilingual, responsive academic homepage for GitHub Pages. Plain HTML, CSS, and JavaScript; no package installation, build process, or third-party runtime. No analytics, trackers, or contact-form backend.

## Content

- `data.js`: profile, 9 projects, 17 publication/presentation/manuscript records, and education.
- `app.js`: English/Chinese copy, rendering, publication filtering and search.
- `styles.css`: responsive layout and print styles.
- `assets/`: portrait and website editions of both CVs. These editions omit phone numbers and referees' private contact details.

Published conference papers (8), journal papers (6), poster (1), and manuscripts (2) are distinguished. Planned submissions remain explicitly marked as planned. Unsubmitted ISSCC 2028 design details are not disclosed. Bibliographic English titles are retained in both language modes; Chinese translations are labelled as translations.

## GitHub Pages

1. Create a repository named `<your-github-username>.github.io` (or use an existing project repository).
2. Put these files at the repository root. Include `.nojekyll`.
3. In **Settings → Pages**, select **Deploy from a branch → main → /(root)**, then Save.
4. The personal site will be at `https://<your-github-username>.github.io/`. A project repository uses `https://<your-github-username>.github.io/<repository>/`.

All local asset paths are relative, so both repository types are supported. There is no need to grant GitHub Actions additional permissions.

## Updating

Edit the profile's `github` value in `data.js` to add your GitHub profile link. Edit the bilingual text in `app.js` and structured content in `data.js`, then commit the changes. Update both CV PDFs when revising them. Do not upload your private CV, source documents, credentials, or referee contact information.

For local preview, run `python -m http.server 4173 --bind 127.0.0.1` in this directory and visit `http://127.0.0.1:4173`.

## Content provenance

Prepared from the owner's Chinese and English CVs on November 1, 2026. Manuscript status is the owner's reported status on that date. Publication search links open title searches, not hosted copies of papers. No unpublished manuscript PDFs are distributed with this website.
