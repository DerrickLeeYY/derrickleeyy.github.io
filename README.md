# Derrick Lee

[www.derrickleeyy.com](https://www.derrickleeyy.com/)

The entire profile lives in [public/index.html](public/index.html). It uses plain HTML, CSS and a small optional script. Open the file in a browser to preview it locally. There are no packages to install.

## Update the profile

Ask ChatGPT with GitHub access to this repository to edit and publish the page, or follow these steps.

1. Open [the profile editor](https://github.com/DerrickLeeYY/derrickleeyy.github.io/edit/main/public/index.html).
2. Find the comment for PROFILE, EXPERIENCE, EDUCATION, PUBLICATIONS or AWARDS.
3. Edit the text. For a new role or award, copy a complete `<li>…</li>` entry. For a new PhD course, copy a `<tr>…</tr>` row inside the coursework table body and update both the course name and grade.
4. Commit to `main` or merge your pull request. [GitHub Actions](https://github.com/DerrickLeeYY/derrickleeyy.github.io/actions/workflows/deploy.yml) publishes the contents of `public/` to GitHub Pages.
5. Check the live page once the deployment finishes.

## Visitor statistics

1. Sign in to [Google Analytics](https://analytics.google.com/) with the Google account used for the old site. In **Admin → Data streams**, select the stream for www.derrickleeyy.com. Check that its measurement ID is `G-G2K21JPWJ9`. To change the destination, replace the `measurementId` in [public/profile.js](public/profile.js). This ID is public. Keep account credentials and API secrets out of the site.
2. For a quick test, open [the live page](https://www.derrickleeyy.com/), choose **Allow** and look at **Reports → Realtime**. A browser that blocks analytics can prevent the visit from appearing.
3. For a date range, use **Reports → User attributes → Overview** for active users by country and city. **Pages and screens** shows page views, which include repeat views. Search for the report by name if your menu differs.

Locations are approximate. Counts exclude people who ignore or decline the prompt, plus visits blocked by privacy tools. The Google tag runs only on the public domain after opt-in. Visitors can change their choice using **Cookie settings** in the footer. A refusal disables the tag and clears the site's analytics cookies. Local and private previews do not send visits.

## Files

- `public/styles.css` controls the dark colour palette, layout and fading dot pattern behind the portrait.
- `public/profile.js` handles desktop navigation highlighting, the copyright year, the email copy button and analytics preferences.
- `public/assets/` contains the original profile photo converted to WebP, the browser tab icon and the local Geist font with its licence.
- `public/404.html` directs visitors from retired pages back to the profile.
- `public/CNAME` keeps the custom domain. Keep the Pages source set to GitHub Actions.

To roll back a change, revert the relevant commit and merge the revert into `main`. The [original Astro site and university projects](https://github.com/DerrickLeeYY/derrickleeyy.github.io/tree/a789fa697c49380ebc594e26e1a87c7f4ee17767) remain in Git history.
