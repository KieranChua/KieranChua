# Kieran Chua Shan En: portfolio

Next.js exported as a static site and hosted on GitHub Pages. Built with
TypeScript, Tailwind CSS, Motion and lucide-react.

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # writes the finished site to ./out
```

## Publish on GitHub Pages

1. Create an empty repository at https://github.com/new. Make it **public**; Pages
   on a private repository needs a paid plan. The name decides the address:
   - `<username>.github.io` gives `https://<username>.github.io/`
   - any other name gives `https://<username>.github.io/<name>/`
2. In the repository, open **Settings > Pages** and set **Source** to
   **GitHub Actions**.
3. In this folder, run:

   ```bash
   git init -b main
   git add .
   git commit -m "Portfolio site"
   git remote add origin https://github.com/<username>/<name>.git
   git push -u origin main
   ```

The workflow in `.github/workflows/deploy.yml` builds and publishes the site. Its
progress is in the **Actions** tab. Every later push to `main` publishes again.

## Edit the content

All text, links, projects, videos, photos and skills are in
[`src/data/portfolio.ts`](src/data/portfolio.ts).

The preview image shown when the link is shared is `src/app/opengraph-image.png`.
Replace it if the name or headline changes.

## Add the event photos

Put these five files in `public/images/`, with exactly these names:

- `IMG-20240907-WA0074.jpg`
- `WhatsApp Image 2026-12-07 at 4.26.26 PM.jpeg`
- `IMG-20240903-WA0030.jpg`
- `IMG-20240903-WA0056.jpg`
- `IMG_20240907_105527_1.jpg`

A missing photo shows "Photo coming soon", and the build prints its name. Photos are
served at their original size, so shrink any that are over about 500 KB.

## Contact form

The form opens a pre-filled draft in the visitor's email app. To send messages
straight from the site, create a form at https://formspree.io and paste its URL into
`contactEndpoint` in `src/data/portfolio.ts`.
