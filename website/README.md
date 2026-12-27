# krisrybak.me — professional website

Modern static website for Kris Rybak. This directory is the new site; the original Symfony project remains untouched at the repository root. Do not install or deploy its legacy dependencies.

## Develop locally

Requires Node.js 22.23.4+ (Node 24 recommended).

```sh
cd website
npm ci
npm run dev
```

Open the URL printed by Astro. Before opening or merging a pull request:

```sh
npm run check
npm run build
npm run test:links
npm run preview
```

## Content and design

- The navigation covers Home, About, Work, Leadership, and Writing; contact links are in the footer.
- Profile, skills and public software project references: `src/data/site.ts`.
- Shared layout and SEO: `src/layouts/Base.astro`.
- Style: `src/styles/global.css`, with Tailwind CSS available.
- Portrait: user-approved existing LinkedIn portrait, optimized to WebP.
- Writing uses Markdown content collections. Create posts in `src/content/writing` and use `draft: true` until their text is reviewed. Drafts are excluded from production builds and visible only in the owner-only editorial preview (`PUBLIC_SITE_PREVIEW=true`); do not deploy this preview build to a public host. Draft Markdown itself is visible in the public source repository, so never include confidential material.
- The biography, wording of credentials and project descriptions are proposed copy; verify them before publication.
- No analytics, trackers, external fonts, client-side JavaScript framework, or server/database required.

## Preview and deployment (not enabled)

Default production canonical URLs use the proposed domain `https://krisrybak.me`. For a GitHub Pages project-site preview without a custom domain, build with:

```sh
SITE_URL=https://krisrybak.github.io SITE_BASE=/krisrybak.com npm run build
SITE_BASE=/krisrybak.com npm run test:links
```

The only deployable output is `website/dist/`. A CI workflow template in `docs/website-ci.yml` describes build validation. Configure GitHub Pages using GitHub Actions once the design and copy are approved. After domain registration, set the Pages custom domain to `krisrybak.me`, configure DNS using the official GitHub documentation, build at base `/`, enable HTTPS, and verify canonical links and sitemap. No DNS, Pages settings or production deployment are changed by this branch.

References: [Astro GitHub Pages guide](https://docs.astro.build/en/guides/deploy/github/), [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

For private design previews, set `PUBLIC_SITE_PREVIEW=true` during build to emit no-index metadata and a restrictive robots.txt. This is not access control; use an owner-only hosting preview. The public GitHub repository remains the source of truth. Leadership copy reflects the owner's account and should be checked for exact role titles before launch.
