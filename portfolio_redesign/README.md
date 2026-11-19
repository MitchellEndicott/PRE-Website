# Mitchell Endicott — Engineering Portfolio redesign

A responsive, static portfolio site built with HTML, CSS, and vanilla JavaScript. No build step or package installation is required.

## Preview locally

Open `index.html` in a browser, or run a local server from this folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish to GitHub Pages

1. Make a backup of the current repository.
2. Copy the contents of this folder into the root of the portfolio repository, keeping the `assets/` folder structure.
3. Commit and push the changes to the branch used by GitHub Pages.
4. Check the published site on desktop and mobile.

The current design uses the project photographs extracted from the engineering portfolio PDF available during this redesign. If you have higher-resolution originals, replace the matching files in `assets/images/` while keeping the filenames unchanged.

## Files

- `index.html` — page content and sections
- `styles.css` — layout, colors, responsive styling, and animation
- `script.js` — navigation, project filters, theme toggle, and image lightbox
- `assets/images/` — project photography
- `Mitchell_Endicott_Resume.pdf` — resume linked from the navigation and contact section

## Before publishing

- Verify that the project descriptions and links are still current.
- Replace any project images with higher-resolution originals if available.
- Confirm the resume PDF is the version you want recruiters to see.
