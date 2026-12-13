# Derrick Lee

One-page résumé for [www.derrickleeyy.com](https://www.derrickleeyy.com/). The website is plain HTML, CSS and a small optional script. All fonts and images are served from this repository.

## Update the profile

1. Open [the profile on GitHub](https://github.com/DerrickLeeYY/derrickleeyy.github.io/edit/main/public/index.html).
2. Find the section you want to change. The headings in the source include PROFILE, EXPERIENCE, EDUCATION, RESEARCH and AWARDS. To add a role, copy an entire `<li>…</li>` entry and edit the text. Keep `class="current"` on the current role or degree.
3. Preview the change and commit to `main`, or open a pull request and merge it when ready.
4. Follow the [Pages deployment](https://github.com/DerrickLeeYY/derrickleeyy.github.io/actions/workflows/deploy.yml). Check the live page and the PDF once the run finishes.

A GitHub-connected coding assistant can do these steps. For example, ask it to “Add this conference paper to Research in DerrickLeeYY/derrickleeyy.github.io, verify the CV still fits on one A4 page and open a pull request.”

## Preview and maintain

Open `public/index.html` in a browser. No local server or JavaScript packages are required. Use the browser’s print preview to check the CV layout.

- `public/index.html` contains the résumé. Text marked `print-only` adds short job descriptions and skills to the CV. Everything in this file is public.
- `public/print.css` controls the A4 version. GitHub Actions runs WeasyPrint on the same HTML to create the downloadable PDF at deployment time. The generated PDF stays out of version control.
- `public/styles.css` controls the screen layout. `public/profile.js` handles navigation, the time in Singapore, dark mode and the email copy button.
- `public/assets/` contains the portrait, the two sizes of the Marina Bay illustration, the monogram and the Geist font with its licence.
- `public/CNAME` preserves the custom domain. Keep the repository’s Pages source set to GitHub Actions.

To reproduce the downloadable CV locally with [WeasyPrint](https://doc.courtbouillon.org/weasyprint/stable/first_steps.html) 70.0 installed, run the following from the repository root.

```sh
weasyprint -q --pdf-tags public/index.html public/Derrick-Lee-CV.pdf
```

The previous Astro site, including its project pages, is preserved in [the history before the redesign](https://github.com/DerrickLeeYY/derrickleeyy.github.io/tree/a789fa697c49380ebc594e26e1a87c7f4ee17767). To undo a change, revert its commit on GitHub and merge the revert into `main`.
