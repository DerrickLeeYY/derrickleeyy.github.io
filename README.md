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
2. The public site sends cookieless page signals automatically, with analytics and ad storage denied. There is no prompt. Private previews, earlier refusals, Global Privacy Control and Do Not Track are excluded. Content blockers may prevent measurements.
3. Standard GA4 reports [may omit these visits](https://support.google.com/analytics/answer/11161109) because the site does not collect the consented traffic needed for behavioural modelling. Do not interpret an empty report as zero traffic.

### Page views by location

For event counts even when the standard reports are empty, an Analytics administrator can [link a BigQuery project](https://support.google.com/analytics/answer/9823238) and enable daily export for this stream. This optional setup is separate from publishing the site. Check project pricing and usage limits first. Once daily tables are available, replace PROJECT_ID and PROPERTY_ID below with the project ID and numeric GA4 property ID. This query counts page views from the previous 30 completed days where data is available. Repeat visits count again. Country and city are approximate and may be unavailable.

```sql
SELECT event_date, geo.country, geo.city, COUNT(*) AS page_views
FROM `PROJECT_ID.analytics_PROPERTY_ID.events_*`
WHERE _TABLE_SUFFIX BETWEEN FORMAT_DATE('%Y%m%d', DATE_SUB(CURRENT_DATE('Asia/Singapore'), INTERVAL 30 DAY))
                        AND FORMAT_DATE('%Y%m%d', DATE_SUB(CURRENT_DATE('Asia/Singapore'), INTERVAL 1 DAY))
  AND event_name = 'page_view'
  AND device.web_info.hostname = 'www.derrickleeyy.com'
GROUP BY event_date, geo.country, geo.city
ORDER BY event_date DESC, page_views DESC
```

## Files

- `public/styles.css` controls the dark colour palette, layout and fading dot pattern behind the portrait.
- `public/profile.js` handles desktop navigation highlighting, the copyright year, the email copy button and automatic cookieless analytics.
- `public/assets/` contains the original profile photo converted to WebP, the browser tab icon and the local Geist font with its licence.
- `public/404.html` directs visitors from retired pages back to the profile.
- `public/CNAME` keeps the custom domain. Keep the Pages source set to GitHub Actions.

To roll back a change, revert the relevant commit and merge the revert into `main`. The [original Astro site and university projects](https://github.com/DerrickLeeYY/derrickleeyy.github.io/tree/a789fa697c49380ebc594e26e1a87c7f4ee17767) remain in Git history.
