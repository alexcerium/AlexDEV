# Refactor validation — 2026-12-25

## Scope and implementation

- Captured the original Astro 4.16.19 source build before changing website source.
- Moved portfolio content and metadata into static HTML; client code now handles interactions only.
- Shared legal-page layout, base-aware URL helper, generated sitemap/robots and canonical metadata.
- Bundled ordered CSS and JavaScript; removed duplicate CSS, dead runtime code and placeholder metadata.
- Corrected malformed gallery handlers, filter/FAQ timing races, modal scroll locking and focus handling; cleaned up observers and timers.
- Added keyboard operation and accessible names without changing the existing controls' dimensions.
- Preserved original assets, typography, colors, layout, responsive rules and motion timings. Preserved hero image loading behavior after detecting an appearance change during optimization.
- Upgraded Astro to 7.5.3, pinned validation tooling and patched transitive selector dependencies. npm audit returned zero advisories.
- Removed 10,311 generated dependency/build/cache files from Git tracking. Kept reproducible package-lock.json and local build tools.
- Consolidated deployment into one workflow with validation before deployment. No deployment was performed during this audit.

## Checks performed

- `astro check`: zero errors, warnings and hints.
- Production static builds for `/AlexDEV/` and `/` with custom-domain metadata.
- Chromium and WebKit: navigation, internal URLs, all project image assets, résumé download, project dialogs, nested gallery, keyboard navigation/Escape, filter and FAQ rapid toggles, diploma flip, mobile menu and viewport/orientation changes.
- Page content present without JavaScript.
- No console errors, warnings or failed requests in the four-viewport visual suite.
- axe-core scan of the homepage: zero reported violations. This automated scan does not certify every possible accessibility scenario.
- 18 visual comparisons: home/project/privacy/terms at 1440×900, 768×1024, 390×844, 844×390, plus tablet/mobile menus. Every capture passes a 0.1% changed-pixel ceiling using pixelmatch's 0.1 color threshold. Maximum final changed-pixel ratio: 0.0208%; desktop, tablet and landscape page/dialog captures were pixel-identical. Small mobile/menu differences occur during animated rendering.

Local evidence is retained in `test-results/baseline/` and `test-results/visual/` (ignored generated artifacts); comparison results are in `test-results/visual/report.json`. The original source/build snapshot is also retained in `/private/tmp/alexdev-audit/baseline/` for this session.

## Limits and deployment

Firefox could not launch locally: macOS rejected a browser subprocess sandbox extension and its software compositor failed before connecting to Playwright. A second launch attempt also failed. Firefox is included in the GitHub Actions validation job together with Chromium and WebKit; that remote job has not been run here.

External Google Fonts and Font Awesome URLs remain as in the original to preserve exact font rendering; they loaded successfully during testing. Core Web Vitals require field data after deployment; no field score is claimed.

Select GitHub Actions as the Pages source, then push the reviewed changes to `main`. The workflow reads the deployed origin/base from configure-pages, supporting repository paths and custom domains. See the [official Astro Pages guide](https://docs.astro.build/en/guides/deploy/github/) for GitHub's initial repository setup.
