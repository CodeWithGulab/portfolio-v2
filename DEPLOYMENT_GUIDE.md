# Deploy a second portfolio on GitHub Pages (free)

**Important:** Your old website is in the `CodeWithGulab.github.io` repository and should be left unchanged. The website in this ZIP belongs in a **new** repository named `portfolio-v2`.

- Old site: https://codewithgulab.github.io/
- New site (after deployment): https://codewithgulab.github.io/portfolio-v2/

## Step-by-step browser upload

1. Log into GitHub as **CodeWithGulab** and visit https://github.com/new .
2. Repository name: `portfolio-v2`. Visibility: **Public**. Do not select Add README. Click Create repository.
3. Extract this ZIP. Open the **portfolio-v2** folder, select its **contents** (index.html, assets folder, .nojekyll, sitemap.xml, etc.), **not** the parent folder or the ZIP itself.
4. In the new repository click **uploading an existing file** (or **Add file > Upload files**). Drag/drop the selected contents. Scroll down, click **Commit changes**.
5. In `portfolio-v2` repository choose **Settings > Pages**. Under **Build and deployment** select **Deploy from a branch**, branch **main**, folder **/(root)**, then **Save**.
6. Once GitHub finishes deployment, open https://codewithgulab.github.io/portfolio-v2/ . Use **Settings > Pages > Visit site** to confirm the exact URL.
7. Test CSS, images, the resume download, the mobile menu, project filters, GitHub/LinkedIn, and email links.

**Do not upload or merge these files into `CodeWithGulab.github.io`**. This would replace the old homepage. Do not rename the new repository without also updating the absolute SEO URLs listed below.

## Search Console and SEO

This package is already configured with project-site canonical, Open Graph and structured-data URLs, plus a project-site sitemap:

- Canonical page: https://codewithgulab.github.io/portfolio-v2/
- Sitemap: https://codewithgulab.github.io/portfolio-v2/sitemap.xml

Open https://search.google.com/search-console/ . If your verified URL-prefix property is `https://codewithgulab.github.io/`, it can include URLs under `/portfolio-v2/`; inspect the exact new project URL. Alternatively, add the project URL as a separate URL-prefix property to report its performance independently. In **Sitemaps**, you can submit `portfolio-v2/sitemap.xml` under the root property, or `sitemap.xml` under the separate project-prefix property.

A robots.txt at `/portfolio-v2/robots.txt` would **not** govern Google crawling. Google reads https://codewithgulab.github.io/robots.txt for this host, which belongs to your old repository. You do not need to edit the old repository just to publish a new project website. Ensure the existing root robots.txt does not disallow `/portfolio-v2/`.

Google indexing and rank are not guaranteed. If both sites have nearly identical copy, Google may choose one canonical result, so make project descriptions and content distinct where practical.

## Free visitor analytics

- Google Analytics 4: https://analytics.google.com/ — create a Web data stream for the new URL and add its Google tag inside `<head>` of `index.html`.
- Microsoft Clarity: https://clarity.microsoft.com/ — add its tracking script to the new `index.html` if you want heatmaps and session recordings.
- Google Search Console: https://search.google.com/search-console/ — queries, clicks, impressions, indexing.

A person’s actual name, email address or personal identity is **not** revealed just because they browse a site. Add a suitable privacy notice and obtain any legally required consent before enabling analytics or recordings.

## Optional updates with Git

After cloning your new repository, edit and push files to the `main` branch. Each successful deployment updates the new portfolio without touching the old one.

## Technical notes

The website is plain HTML/CSS/JS and requires no build, no Node.js packages and no server. Asset paths are relative, so CSS, images and the PDF load from `/portfolio-v2/assets/`. Keep `index.html` and `assets/` together at repo root. `.nojekyll` prevents Jekyll processing.
