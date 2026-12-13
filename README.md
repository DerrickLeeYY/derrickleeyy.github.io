# Derrick Lee

[www.derrickleeyy.com](https://www.derrickleeyy.com/) · [Download the CV](https://www.derrickleeyy.com/Derrick-Lee-CV.pdf)

The profile and the PDF share one source, [public/index.html](public/index.html). The page uses plain HTML and CSS. A small optional script handles the mobile menu, dark mode, section highlighting, Singapore time and copying the email address.

## Update the résumé

With ChatGPT connected to this repository, you can ask it to edit and publish the site. For example, “Add my new paper to Research on www.derrickleeyy.com, check the PDF and publish it to GitHub Pages.”

For a manual edit, use these steps.

1. Open [the profile editor on GitHub](https://github.com/DerrickLeeYY/derrickleeyy.github.io/edit/main/public/index.html).
2. Find the comment for PROFILE, EXPERIENCE, EDUCATION, RESEARCH or AWARDS. Edit the text or copy an entire `<li>…</li>` for a new role or award. The `current` class highlights an ongoing role or degree. Descriptions marked `print-only` appear in the downloadable CV. All text is public.
3. Commit to `main` or merge your pull request. [GitHub Actions](https://github.com/DerrickLeeYY/derrickleeyy.github.io/actions/workflows/deploy.yml) generates the CV and publishes the contents of `public/` to GitHub Pages.
4. Check the website and the CV after the deployment finishes. Keep the CV to one A4 page by shortening the descriptions when needed.

## Files and preview

Open `public/index.html` directly in a browser. No JavaScript package installation is required.

- `public/styles.css` controls the layout, colour themes and the scale around the portrait.
- `public/print.css` controls the A4 résumé. You can check it with your browser’s print preview.
- `public/profile.js` adds optional interactions. Content and links work without it.
- `public/assets/` contains the original profile photo converted to WebP, the DL monogram and the local Geist font with its licence.
- `public/404.html` directs visitors from retired pages to the profile.
- `public/CNAME` keeps the custom domain. Keep the Pages source set to GitHub Actions.

The PDF is generated during deployment. To run the same export locally with [WeasyPrint](https://doc.courtbouillon.org/weasyprint/stable/first_steps.html) 70.0 installed, use this command from the repository root.

```sh
weasyprint --pdf-tags public/index.html public/Derrick-Lee-CV.pdf
```

## Restore an older version

Revert the relevant commit and merge the revert into `main`. The [original Astro site and university projects](https://github.com/DerrickLeeYY/derrickleeyy.github.io/tree/a789fa697c49380ebc594e26e1a87c7f4ee17767) remain in Git history.
