# Khushnuma Enterprise, website

Next.js (App Router), TypeScript, Tailwind CSS, Three.js, GSAP. Design, 3D and animations are the ones of the former HTML version.

## Start

Node.js 20.9 or newer (built and tested with 22).

```
npm install
npm run dev            # http://localhost:3000, for working on it
npm run build          # version for a server with Node.js, then: npm start
npm run build:static   # plain files in out/, for any web server
npm run lint && npm run typecheck && npm run format
```

## Put it online

| Where                                | How                                                                                                                                           |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Netlify, by hand                     | Drop the folder `out` (or the ready `khushnuma-nextjs-upload`) on the Netlify page, as before. Form, redirects and caching work by themselves |
| Netlify or Vercel, from a repository | Connect the repository. They find Next.js and build it. On Vercel the form needs `NEXT_PUBLIC_ENQUIRY_URL`, see below                         |
| Own server                           | `npm run build`, then `npm start` behind https                                                                                                |

**Set the web address before the last build.** `NEXT_PUBLIC_SITE_URL=https://www.your-domain.com` in `.env.local` or in the settings of the host. Canonical links, the sitemap, structured data and the pictures of shared links need it. On Netlify and Vercel builds it is found automatically. All settings are explained in `.env.example`, the website runs without any of them.

## Where things are

| Folder                 | What is in it                                                                                                                                                                                                |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/app`              | The pages. `(site)` has header and footer, `(vr)` is the VR page with a document of its own. Also `sitemap.ts`, `robots.ts`, `manifest.ts` and the page for a wrong address                                  |
| `src/components`       | What one sees, by page, and `ui` for the small parts that all pages share. Server components, except the files named `...-controls.tsx`, which start the scripts of a page in the browser                    |
| `src/features`         | What one can do: film, motion, navigation, products and filters, quotation list, contact form, VR page. No markup, no texts                                                                                  |
| `src/engine`           | The 3D, without any knowledge of pages: `film` (stage, camera stories), `scene` (hall, rooms), `vr`, `ar` (camera mode), `bench` (single models), `materials`, `core` (loading, device, threads)             |
| `src/services`         | The only place that knows where content comes from and where an enquiry goes                                                                                                                                 |
| `src/data`             | The content: company, services, projects, products, photos, texts of the landing page                                                                                                                        |
| `src/types/content.ts` | The shape of this content                                                                                                                                                                                    |
| `src/hooks`, `src/lib` | `use-page` and `scope` (below), addresses, search engine data                                                                                                                                                |
| `src/styles`           | `theme.css` gives Tailwind the names of the design system in `site/tokens.css`. Layout is written with utilities in the components. Scenes, animations and states that scripts switch are in the other files |
| `public/assets`        | Models, textures, light, pictures                                                                                                                                                                            |

## Change content

| What                     | Where                                                                                                                                                                                                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Phone, email, addresses  | `src/data/company.json`. They stand there once                                                                                                                                                                                 |
| A project                | Add it to `src/data/projects.json`, its photos to `public/assets/images/projects` and `src/data/photos.json`. The page, the list, the filters and the sitemap follow. Then `npm run pictures` for the picture of a shared link |
| A service                | The same with `src/data/services.json`                                                                                                                                                                                         |
| A product                | `src/data/products.json`. It appears on the Products page and in VR. `"room": false` keeps it out of VR, `"only": "vr"` out of the Products page                                                                               |
| Landing page texts       | `src/data/landing.json` and `src/components/home`                                                                                                                                                                              |
| The two scenes of a room | `SCENES` in `src/engine/film/stories.ts`. The names, the short lines and the texts of their parts are in `src/data/landing.json`                                                                                               |

## Connect a backend

Nothing is connected yet, and no page has to change for it.

- **Content:** set `API_URL`. The website then asks `API_URL/projects`, `/services`, `/products`, `/photos`, `/company` and `/landing` for the same JSON as in `src/data`, on the server, and renews it every hour (`src/services/source.ts` and `http.ts`). Each answer has a cache tag with its name for `revalidateTag`. A new project or service gets its page with the next build.
- **Enquiries:** set `NEXT_PUBLIC_ENQUIRY_URL` to an address that takes a POST with `multipart/form-data`. The fields are listed in `src/services/enquiry.ts`. Without it Netlify Forms receives them.

## 3D and animation: three rules

1. **Everything belongs to a `Scope`** (`src/lib/scope.ts`). Listeners, timers, GSAP timelines, ScrollTriggers and 3D are started through it and end with it when a page is left. Never use `addEventListener`, `setTimeout` or `gsap.to` in a feature without it, otherwise it keeps running on the next page.
2. **The 3D is not part of React.** Components only place a canvas. So no scroll step and no picture causes React to render.
3. **The large 3D scenes run in a thread of their own** (`film.worker.ts`, `vr.worker.ts`), so the page answers at once. A browser that cannot do this draws them in the page, with the same picture.

Quality is never lowered for slow devices. One GSAP clock drives everything, and nothing is drawn while nothing changes or the scene is out of view.

| In the address |                                                     |
| -------------- | --------------------------------------------------- |
| `?still`       | the landing page without 3D                         |
| `?direct`      | 3D in the page instead of a thread, easier to debug |
| `?debug`       | reports faults in shaders                           |

`NEXT_PUBLIC_DEBUG=1 npm run build:static` gives the console `film`, `gsap` and `vr`, to jump to any place of the film (`film.at(1, 14)`).

## Lines of the main title

"Great spaces deserve great acoustics." has three lines on large screens and two on phones and upright tablets. The line breaks stand in `src/components/home/reel-auditorium.tsx`. The opening animation splits the title at every `<br>`, also at hidden ones, so `src/features/film/intro.ts` takes the hidden ones out first.

## After a change of a model

`npm run parts` writes `src/data/model-parts.json` again from the models in `public/assets/models/bench`.
