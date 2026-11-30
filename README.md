# D.M.P. — Department of Misplaced Pages

> Every missing page has a story. Every lost link deserves to be found.

## Project overview

D.M.P. is a static, interactive lost-and-found office for misplaced webpages and broken links. Visitors can submit a web address for a local investigation, compare its keywords with three fictional archive reports, or arrive through the site's custom missing-page experience.

The project is a frontend prototype: investigations run in the visitor's browser. The site does not contact the submitted destination, persist reports, or recover pages.

## Creative direction: Haunted

The visual concept is a quietly haunted government records office: mysterious and atmospheric, but restrained rather than frightening. Forest-green surroundings, cream paper, brass details, serif headlines, typewriter-like metadata, a paperclip, worn document texture, and red ink stamps give the site a vintage editorial character. The design avoids jump scares, cartoon effects, and neon cyberpunk styling.

## Features

### Missing-page investigation

- The destination recovery desk accepts complete `http://` or `https://` URLs. Invalid, empty, unsupported-protocol, or credential-containing addresses are rejected with on-page guidance.
- On submission, the browser creates a case number and extracts descriptive terms from the URL's host, path, query, and fragment. Common URL words and file extensions are ignored.
- The extracted terms are compared with the names, descriptions, and keywords attached to the archive files. Matching files are ranked by the number of shared terms, and each result explains the overlap. If there are no useful terms or matches, the desk displays a helpful message.
- This is a local keyword comparison, not a live search: there is no external lookup, destination request, backend, or automatic page recovery. Case numbers and reports are not saved and are generated in the current page session.

### Automatic missing-URL detection

GitHub Pages serves the root-level `404.html` document for missing site paths. When that document is opened for a missing route, its script reads the requested path, displays it in the Missing Page Report, fills the investigation form, and starts the same local investigation automatically. The configured repository name lets the page resolve CSS and JavaScript from the project-site base path rather than from the nonexistent nested path.

The deployed project site's custom 404 behavior has been tested: a nonexistent nested route returned HTTP 404 and displayed the D.M.P. interface. This confirms the configured GitHub Pages site at the time of testing; it does not mean that missing pages are recovered.

### Lost archives

The three public files can be expanded with their keyboard-operable **Open File** buttons. Each report contains its file number, incident description, status, and investigation notes:

| File | Report | Status |
|---|---|---|
| `DMP-0142` | The Forgotten Letter | Unclaimed |
| `DMP-0208` | The Broken Connection | Cold trail |
| `DMP-0316` | The Unknown Room | Unverified |

### Case-file animations and Easter egg

- The case file gently fades into view when a page loads.
- A valid investigation submission animates the existing red stamp with a brief press.
- When `404.html` captures a missing pathname, the displayed path receives a short signal-interference effect.
- Activate the **Case open** stamp three times by clicking it or pressing Enter or Space while it is focused to reveal: “CASE 000 — THE DEPARTMENT HAS BEEN LOOKING FOR ITSELF.” The counter resets on page load.

### Navigation and recovery options

On the custom missing-page view:

- **Return Home** navigates to the site root.
- **Go Back** uses browser history when available and otherwise falls back to the homepage.
- **Investigate another URL** clears the current desk results and focuses the address input.

These are navigation and investigation options; the site does not claim that a missing destination has been recovered.

### Accessibility and responsive support

The pages use semantic sections and headings, a skip-to-content link, a programmatically labelled URL field, live status messages, visible keyboard focus, and buttons with expanded-state information for archive reports. The case stamp is a keyboard-operable button, and the revealed Easter-egg message is announced through a polite live region. The stylesheet respects `prefers-reduced-motion` by disabling animations. Case-file typography and paper-text color contrast were adjusted and checked against WCAG AA contrast for the targeted text.

The responsive layout was checked at viewport widths of 320, 375, 390, 768, 1024, and 1440 pixels. Those checks found no horizontal overflow in the tested views.

## Project structure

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

### VS Code Live Server

Open the project folder in VS Code, start the Live Server extension from `index.html`, and visit the local address it provides.

### Python HTTP server

With Python installed, run this command from the project folder:

```sh
python -m http.server 8000
```

Open <http://localhost:8000/> in a browser. To preview the missing-page interface and provide a sample path, visit:

```text
http://localhost:8000/404.html?dmp-path=%2Fletters%2Fforgotten
```

The basic Python server does not route arbitrary missing requests to `404.html`; this query-parameter example is a local simulation. The actual HTTP 404 behavior described above is configured and verified on the deployed GitHub Pages project site.

## GitHub Pages

The live site is published at <https://pramodsiddapur2-droid.github.io/department-of-misplaced-pages/>.

For a GitHub Pages project site:

1. Publish the repository root (where `index.html` and `404.html` are located) in **Settings → Pages**.
2. Keep the `dmp-github-pages-repository` meta tag in both HTML entry pages set to the exact repository name: `department-of-misplaced-pages`.
3. After changing Pages settings or site files, test the deployed homepage and a nonexistent nested URL. Confirm the latter returns HTTP 404 and that its styles, scripts, captured path, and investigation work.

The current deployment has been tested with a nested missing route. The base-path bootstrap uses the configured repository slug for a `*.github.io` project site; user/organization sites and custom domains use the root path.

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript

No frontend framework, backend, database, paid API, or additional runtime dependency is used.

## External fonts and asset credits

The site loads these typefaces from [Google Fonts](https://fonts.google.com/):

- [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) — serif display headings.
- [Source Sans 3](https://fonts.google.com/specimen/Source+Sans+3) — interface and body text.
- [DM Mono](https://fonts.google.com/specimen/DM+Mono) — typewriter-style metadata.

The fonts require an internet connection; local fallback fonts are defined in the stylesheet. The current pages do not load external photos, illustrations, or sounds. The `assets/images/` and `assets/sounds/` folders contain no files at present.

## AI disclosure

- **ChatGPT** assisted with implementation planning, debugging, and project documentation.
- **GitHub Copilot** assisted with code completion and implementation suggestions.

## Limitations

- Investigation matching is a small, client-side comparison against the three included archive reports. It does not check whether a URL is online or query a search service.
- Case records are not persisted; refreshing or leaving the page does not retain investigation results.
- D.M.P. cannot restore or redirect visitors to a missing page unless a real destination is separately available.
- Local Python's basic static server does not reproduce the host's automatic 404 routing; use the documented query override to preview the interface locally.
- Google Fonts are externally hosted and may fall back to local fonts if unavailable.
