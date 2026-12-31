# dillyphilly.dev

Dylan Phillips's portfolio. A static site built with Astro, TypeScript and Tailwind.

```bash
npm install
npm run dev      # local server with live reload
npm run build    # type-check, then build to dist/
npm run preview  # serve the build
```

Needs Node 22.23.4 or newer (`.nvmrc` pins the version).

## Updating content

| To change | Edit |
| --- | --- |
| Current role, email, education, skills | `src/data/profile.ts` |
| Jobs | `src/data/experience.yaml` |
| Earlier jobs, volunteering | `src/data/earlier.yaml`, `src/data/community.yaml` |
| Projects | add or edit a Markdown file in `src/content/projects/` |
| Project logos and screenshots | `public/logos/`, `src/assets/shots/`, then the project's `logo` and `shots` |
| Page descriptions used in search and sharing | `src/lib/pages.ts` |

The home page, experience page and résumé all read the same data. `src/content.config.ts` validates it, so a mistake
fails the build. Keep `/resume` to one printed page.

The bio on the About page and the introduction on the home page are written directly in `src/pages/`.

Links to other sites open in a new tab. `src/middleware.ts` does that at build time, so write them as ordinary links.

## Colors

Each page owns one color, set by `data-paint` and defined in `src/styles/global.css`. That file also holds the
brush-stroke page transition.

## Hosting

Cloudflare deploys `main` to dillyphilly.dev with `npx wrangler deploy`. `wrangler.jsonc` tells it to build the site and
serve `dist/` as static files. Redirects for old URLs live in `public/_redirects`.

Vercel only redirects its `*.vercel.app` addresses to dillyphilly.dev (`vercel.json`).
