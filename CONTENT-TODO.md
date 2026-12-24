# Content to do

Things the site needs from Abhinav. Until each one arrives, it stays off the page.

1. **Project links** for the four main projects. (Illustrations are in place; real screenshots can still be added.)
   - Images go in `src/assets/work/` (see "Image names" below). A real screenshot named `<name>-real.png` wins over an illustration named `<name>.png`. Add a `realAlt` line in `src/data/projects.ts` for each real screenshot, and a `focus` value if the subject is off-centre.
   - Code, demo or report links go in the `links` field of each project in `src/data/projects.ts`.
2. **The M.Tech start year** at IIT Mandi.
3. ~~A portrait~~: done (`src/assets/portrait.jpg`). A larger photo (at least 1200 × 1500 px) would look sharper.
4. **A public CV** without the phone number, salary or unpublished papers: `public/abhinav-dogra-cv.pdf`.
5. **Certificate verification links** for the three Oracle Cloud Infrastructure certifications (`url` in `src/data/about.ts`).
6. **Please confirm:** the introduction, the About text, and the project descriptions.
7. **Permission** from the lab head to show the QSecAI Lab website. It is in `src/data/more.ts` with `show: false` until then.
8. **Publications**, when ready, in `src/data/publications.yaml`.
9. **The final web address**: `site.config.mjs`.
10. **Current job (Project Associate-I):**
    - the host institute
    - two or three lines on what I personally do on the project
11. ~~Images from `portfolio-image-prompts.md`~~: done. All 12 are in, with the Gemini mark removed. `social-share` is in
    `scripts/assets/` and drawn into `public/og.png` by `npm run og`.
12. **More detail for the smaller projects** (MedVision AI, EcoVision AI, pothole detection, FertiNet-X2). Their pages
    say only what is known for sure. Add `problem`, `result` and `tools` in `src/data/more.ts` (for example the model,
    the dataset, and any scores), and a date for FertiNet-X2.
13. **Three Experience images**: `job-reachify`, `job-gaotek`, `job-truely`. Prompts are in `experience-image-prompts.md`.
    Until they exist, each job shows a coloured box with the company name.
