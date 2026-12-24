# Abhinav Dogra: portfolio

A static site built with Astro and TypeScript. Plain CSS, no UI framework, no trackers.

## Run it

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # type check, then build into dist/
npm run preview    # serve dist/ locally
```

Checks, run after a build (they need Chrome or Edge installed):

```sh
npm run check:nav     # clicks every header link on desktop, phone, reduced motion and without JavaScript
npm run check:links   # every internal link and #anchor resolves
npm run shots         # screenshots in shots/, both themes
```

## Where things live

| What | File |
|---|---|
| Name, introduction, About text, email, profile links | `src/data/profile.ts` |
| Main projects (and their pages) | `src/data/projects.ts` |
| More projects (cards, each with its own page) | `src/data/more.ts` |
| Experience | `src/data/experience.ts` |
| Skills, education, certifications, Kaggle and LeetCode | `src/data/about.ts` |
| Publications | `src/data/publications.yaml` |
| Contact heading and image | `src/data/contact.ts` |
| Colours, type, spacing | `src/styles/tokens.css` |
| Site address and base path | `site.config.mjs` |

Every data file is checked against a schema when the site builds, so a typo fails the build with a clear message.

## Add a project

Add an entry to `src/data/projects.ts`. Its page appears at `/work/<slug>/`, and it takes the next place in the
grid on the main page (the pattern is: wide, then a 7 + 5 pair, then wide). Leave out `problem` or `result` if
there is nothing true to say; the page only shows the sections that exist. `links`, `gallery` and `video` are optional.

## Add a job

Add an entry to the top of `src/data/experience.ts` (newest first). One to three lines.

## Add a paper

Add an entry to `src/data/publications.yaml`. The fields are listed at the top of the file. The list replaces
"Publications will be listed here." by itself.

## Change images

Put files in `src/assets/work/`, named after the `image` field of the project, job or contact entry:

- `muksb-real.png`: a real screenshot or figure. Shown whole, inside a soft frame. Always wins.
- `muksb.png`: an illustration. On the main page it is faded into the card colour (`cover.background`), with
  the title and summary laid over it; on the project page it is shown at full strength. Frames are 21:9 and 16:10
  on desktop, 4:3 on phones. If the subject is off-centre, set `focus`
  in the data file (for example `'50% 35%'`) so the crop keeps it.
- No file: a flat cover with the title.

The site makes AVIF and WebP versions at the sizes used. If any illustration is shown, the footer says
"Project cover images are illustrations."

The portrait goes at `src/assets/portrait.jpg` (or `.png` / `.webp`). At build time its edge colours are read and it
breaks into strips of those colours at its sides (`src/lib/portrait-strips.ts`), so a new photo needs no code change. The CV link appears only when
`public/abhinav-dogra-cv.pdf` exists. After changing the name or introduction, run `npm run og` to redraw the
link-preview image (the name over `scripts/assets/social-share.jpg`).

The contact picture (`contact`) fills the contact block behind the text.

## Deploy

1. Push the project to a GitHub repository.
2. In the repository, go to Settings, then Pages, and set Source to "GitHub Actions".
3. Push to `main`. `.github/workflows/deploy.yml` builds and publishes the site.

The workflow sets the address and base path itself, so the same code works as a user site
(`username.github.io`) or a project site (`username.github.io/repo/`). For a custom domain, set `SITE_URL`
in `site.config.mjs` and add the domain in the Pages settings.
