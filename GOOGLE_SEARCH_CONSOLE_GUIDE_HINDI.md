# Naye Portfolio ki Google Search Console Guide

**Purana portfolio safe rahega:** https://codewithgulab.github.io/

**Naya portfolio:** https://codewithgulab.github.io/portfolio-v2/ (jab `portfolio-v2` repo publish ho jayega).

1. `DEPLOYMENT_GUIDE.md` ke steps follow karo. Old `CodeWithGulab.github.io` repository mein kuch overwrite na karo.
2. Site live hone par `https://codewithgulab.github.io/portfolio-v2/sitemap.xml` check karo.
3. https://search.google.com/search-console/ kholo.
4. Agar root URL-prefix property `https://codewithgulab.github.io/` verified hai to usme new project URL inspect kar sakte ho. Alag tracking ke liye `https://codewithgulab.github.io/portfolio-v2/` ki separate URL-prefix property bhi add kar sakte ho.
5. Root property mein **Sitemaps** > `portfolio-v2/sitemap.xml` submit karo. Agar separate project property select ki hai to **Sitemaps** > `sitemap.xml` submit karo.
6. **URL Inspection** mein `https://codewithgulab.github.io/portfolio-v2/` check karo; agar option mile to **Request Indexing** karo.
7. Crawling/indexing ke liye time lag sakta hai aur ranking guarantee nahi hoti.

**robots.txt:** GitHub Pages ke same host par sirf root `https://codewithgulab.github.io/robots.txt` effective hota hai. Naye project ka apna `/portfolio-v2/robots.txt` Google ke liye host robots file nahi hota. Isliye old repo ki robots file ko unnecessary edit mat karo; bas check karo usme `/portfolio-v2/` blocked na ho.

**SEO URLs already fixed in this version:** canonical, og:url, social previews, structured data, and sitemap all point to new project URL.
