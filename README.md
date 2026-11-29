> **SECOND PORTFOLIO EDITION:** This package is preconfigured for **https://codewithgulab.github.io/portfolio-v2/** using a NEW public `portfolio-v2` repository. Leave the existing `CodeWithGulab.github.io` repository unchanged. For accurate instructions, read **`DEPLOYMENT_GUIDE.md` first**. Older general hosting examples below may use the root homepage; they are not the deployment instructions for this edition.

# Gulab Parmar — Developer Portfolio

A polished, responsive, **ready-to-deploy portfolio** built using Gulab Parmar's uploaded resume and profile photo.

**No install, no build, no environment variables, no API keys, no backend.** It uses HTML, CSS, and JavaScript. Every visual is CSS/SVG or an asset bundled in this folder.

## 30-second start

1. Unzip `Gulab_Parmar_Second_Portfolio_GitHub_Pages.zip`.
2. Open `index.html` in Chrome, Edge, Firefox, or Safari.
3. That's it. All layout and filters work as a normal static page; external profiles and the Google font require an internet connection.

**Windows:** You can also double-click `START_WEBSITE.bat` for a local URL; Python is optional. If you have Python installed, open a terminal here and run:

```bash
python -m http.server 5500
```

Then visit **http://localhost:5500**. On Windows, `py -m http.server 5500` also works.

## Deploy as a SECOND GitHub Pages portfolio (without changing your old site)

1. Create a new public repository named **`portfolio-v2`** under `CodeWithGulab`: https://github.com/new .
2. Upload **everything inside this `portfolio-v2/` folder** directly into the new repository root (not the ZIP or an extra nested folder).
3. In the **new** repository select **Settings → Pages → Deploy from a branch → main → /(root) → Save**.
4. After publication, open **https://codewithgulab.github.io/portfolio-v2/**.
5. Leave `CodeWithGulab.github.io` unchanged; that is your **old** website.

See **`DEPLOYMENT_GUIDE.md`** for detailed steps. Relative asset paths and absolute SEO URLs are already configured for the new subpath.

### Upload from Git (alternative)

In a terminal inside the `portfolio-v2` folder:

```bash
git init
git add .
git commit -m "Launch Gulab portfolio"
git branch -M main
git remote add origin https://github.com/CodeWithGulab/portfolio-v2.git
git push -u origin main
```

Only use these commands with an empty **new** repository. If it already contains commits, do not force push; update it carefully instead.

## Deploy to Netlify — easiest drag and drop

1. Visit https://app.netlify.com/drop and sign in.
2. Drag the **unzipped portfolio folder** onto the deployment area.
3. Netlify publishes the site. Open the assigned public URL.
4. Optionally connect your domain and customize the site name in Netlify.

`netlify.toml` is already included. **No build command is required.**

## Deploy to Vercel

1. Create a GitHub repository containing these files.
2. On https://vercel.com/new import that repository.
3. Select **Other** (static website) if prompted, leave Build Command **blank**, and use the repository root as the output directory (`.`) where that option is required.
4. Deploy. The included `vercel.json` provides basic security headers.

No Node.js packages are needed for production.

## Site features

- Custom dark visual design, plus working light/dark toggle saved on your device.
- Responsive desktop, tablet and phone layouts.
- Mobile menu and section highlighting.
- Animated entrance effects, moving skill marquee, hover effects, reading-progress indicator and cursor glow.
- Project gallery with working `All`, `Web`, `Prototypes`, and `Learning builds` filters.
- Verified public Tic-Tac-Toe **live demo** and GitHub source link.
- GitHub repository for Stone Paper Scissors, clearly labelled as a **fork**.
- Functional email/contact links and copy-email button; **no fake contact form**.
- Resume PDF download and your supplied black-and-white profile photo.
- SEO metadata, social-share preview image, favicon, JSON-LD profile details, semantic sections, keyboard focus styles and reduced-motion support.
- No third-party animation frameworks or tracking scripts.

## File structure

```text
portfolio-v2/
├── index.html                         # Entire website structure and content
├── assets/
│   ├── styles.css                     # Responsive styles and animation
│   ├── script.js                      # Filters, theme, menu, copy email etc.
│   ├── gulab-profile.webp             # Optimized supplied portrait
│   ├── Gulab_Parmar_Resume.pdf        # Original resume, downloadable
│   ├── social-preview.jpg             # Social share preview graphic
│   ├── favicon.svg
│   └── apple-touch-icon.png
├── .nojekyll                          # GitHub Pages compatibility
├── netlify.toml                       # Netlify deployment settings
├── vercel.json                        # Vercel deployment settings
├── sitemap.xml
├── START_WEBSITE.bat                  # Optional Windows launch helper
├── DEPLOYMENT_GUIDE.md                # Extra setup and editing instructions
├── LINK_VERIFICATION.md               # Verified and unverified external links
├── TEST_RESULTS.md                    # Test results and limitations
├── tests/
│   ├── validate_site.py               # Offline automated validation
│   └── test_portfolio.py              # Optional Playwright browser tests
└── README.md
```

## Editing your details

- **Bio / skill / education / project text:** Edit `index.html`.
- **GitHub / LinkedIn / email:** Replace their links or addresses in `index.html` (and email in `assets/script.js` for the copy button).
- **Photo:** Replace `assets/gulab-profile.webp` with another optimized image using the same filename.
- **Resume:** Replace `assets/Gulab_Parmar_Resume.pdf` using the same filename.
- **Accent color:** Search `--accent:` in `assets/styles.css` and adjust the dark/light values.
- **Projects:** Edit project cards in `<section id="work">`, update their `data-category` attribute for the filters.
- **Share preview:** Replace `assets/social-preview.jpg`. For the best social sharing on a custom domain, update the existing **absolute HTTPS** `og:image` and `twitter:image` URLs if you change the deployment hostname.

## Important factual notes

- All background details are based on the uploaded one-page resume, including **B.Tech 5th semester**, **diploma CGPA 9.11**, university, technologies, certifications and named projects. Update semester as your education progresses.
- The **Stone Paper Scissors** public repository is a fork of another GitHub user; the portfolio discloses this and does not claim its original code is fully yours.
- GanPaT Guru, Mahee Tour & Travels and CampusPresence have no confirmed public demo/repository URLs in the resume or verified public GitHub profile. Their cards use a real email request action instead of pointing to invented links.
- The **LinkedIn** address is taken from the resume. LinkedIn restricts some automated verification; sign in and confirm it opens your intended profile before sharing publicly.
- The site is **not hosted** until you complete one of the deployment options above.

## Automated checks

To run offline structure, syntax, and asset checks:

```bash
python tests/validate_site.py
node --check assets/script.js
```

Playwright browser smoke tests are also included for environments with a normal Chromium installation and Playwright Python package:

```bash
python tests/test_portfolio.py
```

For an HTTP test, start `python -m http.server 8765` first. If Chromium blocks local URL navigation, the test falls back to embedded HTML/CSS/JavaScript rendering. After deployment, manually verify GitHub, LinkedIn, email, and mobile behavior with your own browser.

## License / attribution

Portfolio created specifically for Gulab Parmar. Your original uploaded photo and resume are included for your own deployment. The Stone Paper Scissors repository is linked with proper fork disclosure.

## Google indexing / SEO

This package adds a project-site sitemap, canonical URL, absolute social-preview URLs, and Google Search Console instructions: see `GOOGLE_SEARCH_CONSOLE_GUIDE_HINDI.md`. **Project homepage is `https://codewithgulab.github.io/portfolio-v2/`; update absolute URLs if you rename the repository.**
