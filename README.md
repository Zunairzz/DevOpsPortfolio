# M. Zunair Sarwar · Portfolio

Personal portfolio: skills, services, featured projects and a live list of all public GitHub repos.

**Stack:** React 19 + Vite, three.js for the 3D scene (`src/three`), plain CSS with light and dark themes, Font Awesome icons as CSS masks (`src/icons.css`). The contact form opens a filled-in Gmail draft.

## Run

```bash
npm install
npm run dev
```

## Edit the projects

All project cards live in `src/data/projects.js`:

- `PROJECTS`: featured and other projects (title, category, description, tech, `live` URL, `repo` name, `private`).
- `CATEGORIES`: the filter tabs.
- `HIDDEN_REPOS`: repos to leave out of the live "All Repositories" section.

The "All Repositories" section reads `https://api.github.com/users/Zunairzz/repos` in the browser, so new public repos show up without a redeploy.
