# GOLS website (gols1.com)

Static site for Garden of Languages and Services LLC, published with GitHub Pages
through `.github/workflows/static.yml`. The custom domain is set in `CNAME`.

- French pages sit at the root, English in `en/`, Haitian Creole in `ht/`.
- Inner pages share `style.css`; the three homepages keep their own styles in the page.
- `main.js` handles the theme toggle and the mobile menu on every page.
- `robots.txt` and `sitemap.xml` help search engines find all 27 pages.
  Update `<lastmod>` in `sitemap.xml` when a page changes.
- The contact form posts to Web3Forms; the access key in the form is public by design.
