# sounddesk landing page

A one-page introduction to sounddesk for music producers and developers. The site uses React, TypeScript, Vite, Tailwind CSS and shadcn/ui Base Nova components customized for SoundDesk. Interactive components use Base UI primitives.

## Run locally

Use Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Run `npm run build` to check TypeScript and create the static site in `dist/`. Run `npm run preview` to check that build. The build uses relative asset paths.

## Deploy to GitHub Pages

In the GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.

Pull requests targeting `main` run the production build. A push to `main` builds the site and deploys `dist/` to GitHub Pages. You can also run **Deploy to GitHub Pages** from the **Actions** tab with `main` selected.

## Content and assets

Project and documentation links point to the [DAW source repository](https://github.com/fecabrera/daw). The preview images are WebP versions of the DAW repository's [user-guide screenshots](https://github.com/fecabrera/daw/tree/main/docs/assets/screenshots). Space Grotesk and Outfit are served locally through Fontsource under the SIL Open Font License.
