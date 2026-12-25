# Александр Маткава — портфолио

Static Astro portfolio. Node.js 24 is recommended; the deployed site needs no server runtime.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

The default address is `https://alexcerium.github.io/AlexDEV/`. All asset and page URLs use Astro's configured base. To build for a custom domain:

```sh
SITE_URL=https://zencreate.pro BASE_PATH=/ npm run build
```

In GitHub, select **Settings → Pages → Source → GitHub Actions**. The single deployment workflow validates pull requests and deploys `main`. It reads the published origin and repository path from Pages configuration. Upload only `dist/` when using another static host.

## Source

- `src/data/site.js`: portfolio content.
- `src/data/render.js`: build-time repeated markup templates; accepts only repository-owned content.
- `src/components/`: page sections and shared metadata.
- `src/scripts/`: navigation, animations and dialogs.
- `src/styles/`: original ordered responsive styles, bundled by Astro.
- `public/assets/`: images and résumé.
- `src/pages/`: static routes, sitemap and robots file.

## Validation

```sh
npx playwright install chromium firefox webkit
npm test
```

Visual comparison requires a reference directory captured using the same browser version and fonts:

```sh
node scripts/serve-static.mjs dist 4321 /AlexDEV
TEST_URL=http://127.0.0.1:4321/AlexDEV/ BASELINE_DIR=/path/to/baseline npm run test:visual
```

Generated dependencies, build output and test artifacts are ignored. The lockfile pins the toolchain. SVGO's selector dependencies are overridden to patched releases until its upstream constraints are updated.
