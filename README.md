# D.M.P. — Department of Misplaced Pages

## Project concept

D.M.P. is a mysterious, vintage government lost-and-found office for misplaced webpages and broken links. Its editorial-style entry page presents an official missing-page case file, a destination recovery desk, and a small public archive.

## Features currently implemented

- Responsive, accessible landing page with a forest-green office palette, cream case-file document, muted brass details, and subtle paper/film grain.
- Physical case-file details, including a paperclip, layered paper texture, an ink-style red case stamp, and a small "Property of the Internet — Do not discard" mark.
- Matching visual entry page in `index.html` and `404.html`. The latter is a static page and does not itself configure an HTTP 404 response.
- When `404.html` is served for a missing route, it displays the requested path, fills the intake form, opens a uniquely numbered local case, and searches the archive automatically. It does not claim that a page was recovered.
- Missing-page navigation includes Return Home, Go Back (with a home fallback when browser history is unavailable), and an action to investigate another URL.
- Relative assets use an early base-path bootstrap. GitHub Pages project sites use the repository slug configured by the `dmp-github-pages-repository` meta tag in both entry pages.
- Local intake form with strict HTTP/HTTPS address validation, client-generated case numbers, URL keyword extraction, and relevance-ranked matching against the existing archives. Results explain matching terms or provide next-step guidance when no files match.
- Three government-file-style archive cards with keyboard-operable "Open File" controls. Detailed reports include a file number, incident description, status, and investigation notes.
- Skip link, visible keyboard focus, live form feedback, and reduced-motion support.

## Project folder structure

```text
department-of-misplaced-pages/
├── index.html
├── 404.html
├── README.md
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── investigator.js
│   └── archive.js
└── assets/
    ├── images/
    └── sounds/
```

## Run locally

Open the project folder in VS Code and use the Live Server extension to serve `index.html`.

Alternatively, with Python installed, open a terminal in the project folder and run:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

To preview the missing-page experience locally, serve `404.html` with a query override, for example:

```text
http://localhost:8000/404.html?dmp-path=%2Fletters%2Fforgotten
```

The basic Python static server does not route missing requests to `404.html`; use the query override for a visual simulation, or configure a local server's not-found document.

## GitHub Pages deployment preparation

1. Keep `index.html`, `404.html`, and the `css/` and `js/` folders at the published site root.
2. In both HTML files, set the `dmp-github-pages-repository` meta tag to the exact repository name used for the project site. The current value is `department-of-misplaced-pages`.
3. In the repository's **Settings → Pages**, publish the intended branch and root folder (or the folder that contains these site files).
4. After publishing, open a real nonexistent nested path under the project URL. Confirm the page styling/scripts load, the path is captured, and the server responds with HTTP 404.

Expected project-site URL: <https://pramodsiddapur2-droid.github.io/department-of-misplaced-pages/>.

The project-site base path is inferred from that configured repository slug on `*.github.io`; custom-domain and user/organization sites use `/` as their base path.

## AI disclosure

- ChatGPT assisted with implementation planning, debugging, and project documentation.
- GitHub Copilot assisted with code completion and implementation suggestions.

## Technologies used

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts (Playfair Display, Source Sans 3, and DM Mono; requires an internet connection to load)

## Current limitations

- Investigation and case numbers are client-side demonstrations only: reports are not persisted, and no backend, external lookup, or actual page recovery is implemented.
- GitHub Pages deployment and its actual HTTP 404 response have not been configured or tested. The nested-route experience requires the repository slug meta tag to match the published project-site repository.
- The `assets/images/` and `assets/sounds/` folders are reserved and currently empty.
