# Test Results — 28 October 2026

## Passed

- 17 of 17 static validation checks pass (`python tests/validate_site.py`).
- JavaScript syntax passes `node --check assets/script.js`.
- Browser interaction checks pass on all 4 viewport sizes: 1440px, 768px, 390px, and 320px.
- Across all tested sizes: profile photo rendered, 5 projects present, project filters show the correct cards, theme toggles both ways, no JavaScript page errors, and no horizontal page overflow.
- Mobile: menu opens, menu links close it after selection.
- All locally referenced files exist; the downloadable PDF matches the uploaded original file byte-for-byte.

## Browser environment limitation

The browser in the test environment blocks navigation to local URLs through administrator policies. The smoke tests were therefore completed by rendering the exact HTML, CSS, JavaScript, and portrait inline in Chromium. This validates the page layout and interactions but is not an end-to-end test of production hosting. For an HTTP test on your computer, run `python -m http.server 8765` in the site directory and then `python tests/test_portfolio.py`.

## External links

GitHub account and two specific repositories were publicly verified. Tic-Tac-Toe's demo URL is published in its GitHub README; automated access to the live site could not be reconfirmed in the final test environment. LinkedIn's URL comes from the resume and GitHub profile; LinkedIn restricts automated page access. Email links rely on the visitor having a configured mail app. See `LINK_VERIFICATION.md`.

The site is ready to upload to static hosting; it is not deployed to a public URL by this package.
