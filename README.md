# Derrick Lee

[www.derrickleeyy.com](https://www.derrickleeyy.com/)

The entire profile lives in [public/index.html](public/index.html). It uses plain HTML, CSS and a small optional script. Open the file in a browser to preview it locally. There are no packages to install.

## Update the profile

Ask ChatGPT with GitHub access to this repository to edit and publish the page, or follow these steps.

1. Open [the profile editor](https://github.com/DerrickLeeYY/derrickleeyy.github.io/edit/main/public/index.html).
2. Find the comment for PROFILE, EXPERIENCE, EDUCATION, RESEARCH or AWARDS.
3. Edit the text. For a new role or award, copy a complete `<li>…</li>` entry. For a new PhD course, copy a `<tr>…</tr>` row inside the coursework table body and update both the course name and grade.
4. Commit to `main` or merge your pull request. [GitHub Actions](https://github.com/DerrickLeeYY/derrickleeyy.github.io/actions/workflows/deploy.yml) publishes the contents of `public/` to GitHub Pages.
5. Check the live page once the deployment finishes.

## Files

- `public/styles.css` controls the dark colour palette, layout and fading dot pattern behind the portrait.
- `public/profile.js` handles desktop navigation highlighting, Singapore time and the email copy button.
- `public/assets/` contains the original profile photo converted to WebP, the browser tab icon and the local Geist font with its licence.
- `public/404.html` directs visitors from retired pages back to the profile.
- `public/CNAME` keeps the custom domain. Keep the Pages source set to GitHub Actions.

To roll back a change, revert the relevant commit and merge the revert into `main`. The [original Astro site and university projects](https://github.com/DerrickLeeYY/derrickleeyy.github.io/tree/a789fa697c49380ebc594e26e1a87c7f4ee17767) remain in Git history.
