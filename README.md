<p align="center">
  <img src="./public/gitometry-readme-banner.svg" alt="Gitometry — Measure your code. Understand your impact." width="100%">
</p>

<h1 align="center">Gitometry</h1>

<p align="center"><strong>Measure your code. Understand your impact.</strong></p>
<p align="center">GitHub contribution analytics, repository intelligence, contribution history and shareable developer profile tools.</p>

<p align="center">
  <a href="https://gitometry.vercel.app"><strong>Open Gitometry</strong></a>
  · <a href="https://gitometry.vercel.app/demo">Live demo</a>
  · <a href="./DEMOS.md">Card catalogue</a>
  · <a href="./docs/API.md">API reference</a>
  · <a href="./CONTRIBUTING.md">Contributing</a>
  · <a href="https://github.com/ajay-bhojani/Gitometry-Project/issues/new/choose">Report an issue</a>
</p>

<p align="center">
  <a href="https://github.com/ajay-bhojani/Gitometry-Project/actions/workflows/docs.yml"><img src="https://github.com/ajay-bhojani/Gitometry-Project/actions/workflows/docs.yml/badge.svg?branch=main" alt="Public documentation checks"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" alt="Next.js 15">
  <img src="https://img.shields.io/badge/React-19-149eca?logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/Node.js-24%20LTS-339933?logo=nodedotjs&logoColor=white" alt="Node.js 24">
</p>

---

> [!WARNING]
> **Work in Progress — Active Development**
>
> Gitometry is currently under active development. The project is not yet fully optimized, and some features, interfaces, and functionalities may be incomplete, subject to changes, or occasionally experience unexpected issues. Performance, responsiveness, and overall user experience are still being refined.
>
> Please consider this an evolving project rather than a fully polished or production-ready release. Your feedback, suggestions, and bug reports are welcome and appreciated.

## Overview

Gitometry turns public GitHub activity into useful context. It brings profile metrics, contribution patterns, repository signals and shareable visuals into one responsive workspace.

Explore contribution history, understand repository activity, compare public developer profiles, create a GitHub profile README, and turn available GitHub data into visual experiences.

Gitometry is an independent project and is not affiliated with, endorsed by, or an official product of GitHub. Its analytics describe data returned by GitHub; they do not measure engineering skill, code quality, productivity or professional ability.

## Product features

- **Profile analytics:** public profile information, repository totals, stars, forks, languages and contribution summaries.
- **Contribution history:** explore longer-term activity and date-based contribution history beyond the standard recent-year view.
- **Repository intelligence:** search, sort and filter public repositories; inspect repository details, contributors and available weekly activity.
- **Profile comparison:** compare two public GitHub profiles using available profile, repository, language and contribution metrics.
- **Activity timeline:** explore recent public GitHub events by date, repository and event type.
- **README Studio:** compose a GitHub profile README with configurable sections, editable Markdown, previews and export.
- **Card Library:** browse 50 profile card designs (25 static and 25 animated) and 25 colour palettes.
- **Identity Cards:** generate shareable developer identity visuals and export supported formats.
- **GitHub Wrapped:** create a year-in-review story from available contribution history.
- **Visual Experiences:** explore additional visual formats based on public profile data.
- **Shareable gallery:** publish a username-specific visual gallery.
- **Status:** inspect application and GitHub API dependency health.
- **Theme support:** persistent dark and light themes built on a shared semantic colour system.
- **Responsive experience:** layouts adapt to phones, tablets, laptops and wide desktop screens, with keyboard focus and reduced-motion support.

Data availability depends on GitHub API coverage, rate limits, permissions and the visibility of upstream information. Missing data is not automatically treated as zero.

## Application routes

| Route | Purpose |
| --- | --- |
| [Home](https://gitometry.vercel.app/) | Product overview and GitHub username lookup |
| [/demo](https://gitometry.vercel.app/demo) | Live profile and card demo |
| [/analytics](https://gitometry.vercel.app/analytics) | Profile analytics and contribution history |
| [/history](https://gitometry.vercel.app/history) | Redirects to the unified analytics experience |
| [/repositories](https://gitometry.vercel.app/repositories) | Repository explorer and repository insights |
| [/compare](https://gitometry.vercel.app/compare) | Compare two public GitHub profiles |
| [/timeline](https://gitometry.vercel.app/timeline) | Recent public activity timeline |
| [/studio](https://gitometry.vercel.app/studio) | GitHub README Studio |
| [/cards](https://gitometry.vercel.app/cards) | Profile card library |
| [/identity](https://gitometry.vercel.app/identity) | Developer identity card generator |
| [/wrapped](https://gitometry.vercel.app/wrapped) | Year-based GitHub Wrapped |
| [/experiences](https://gitometry.vercel.app/experiences) | Curated visual experiences |
| [/gallery/[username]](https://gitometry.vercel.app/gallery) | Username-specific shareable gallery |
| [/status](https://gitometry.vercel.app/status) | Application and API status |

## Card catalogue and documentation

The [card catalogue](./DEMOS.md) covers all 50 supported designs—25 static and 25 animated—with names, categories, descriptions, previews and copy-ready examples.

For hosted integrations and supported interfaces, see:

- [API reference](./docs/API.md)
- [Integration guide](./docs/INTEGRATION.md)
- [Card parameter reference](./docs/PARAMETERS.md)
- [Errors and troubleshooting](./docs/ERRORS.md)
- [Rate limits and availability](./docs/RATE-LIMITS.md)
- [Frequently asked questions](./docs/FAQ.md)

You can also browse the [live card gallery](https://gitometry.vercel.app/cards).

## Who is Gitometry for?

- **Developers** who want a clearer view of their public GitHub activity.
- **Open-source contributors** interested in exploring their work and contribution patterns.
- **Repository maintainers** who want an accessible overview of public repository information.
- **Students and job seekers** presenting projects and development activity.
- **Technical writers and profile curators** creating informative GitHub READMEs.

## Repository scope

This repository contains the public Gitometry project overview, documentation, supported integration references, examples, card demonstrations and community resources.

The application source code is maintained separately and is not included here. This repository is not an application source mirror, application download, or self-hosting package. It does not contain private application components, deployment configuration or credentials.

## Explore Gitometry

The hosted application is the primary way to experience the product:

- **Website:** [gitometry.vercel.app](https://gitometry.vercel.app)
- **Live demo:** [gitometry.vercel.app/demo](https://gitometry.vercel.app/demo)
- **Card gallery:** [gitometry.vercel.app/cards](https://gitometry.vercel.app/cards)


## Brand assets

The README banner and theme-specific logo files are maintained in `public/` and synced with the current hosted Gitometry brand:

- [README banner (1600 × 420)](./public/gitometry-readme-banner.svg)
- [Light-mode logo](./public/logo-white-mode.svg)
- [Dark-mode logo](./public/logo-dark-mode.svg)

Use the light-mode logo on light surfaces and the dark-mode logo on dark surfaces. Keep the original SVG files intact when reusing the brand assets.

## Screenshots

This repository does not currently include verified, up-to-date production screenshots. We do not use fabricated or temporary images as product screenshots. See the [screenshots directory guide](./public/screenshots/README.md) for adding verified assets; in the meantime, visit the [live application](https://gitometry.vercel.app).

## Technology

The hosted application uses the following stack:

| Layer | Implementation |
| --- | --- |
| Framework | Next.js 15 App Router |
| UI | React 19 |
| Language | TypeScript 5 |
| Styling | CSS design tokens and modular stylesheets |
| Icons | Lucide React |
| Data | GitHub REST and GraphQL APIs through server-side route handlers |
| Runtime | Node.js 24 |
| Package manager | npm |
| Tests | Vitest and Playwright |
| Hosting | Vercel |

Typography uses locally served, build-optimized font assets: Manrope for interface text, Space Grotesk for display headings and IBM Plex Mono for technical data.

The workflow badge above reports checks for this public documentation repository only. It does not run or report the private application build, production deployment or uptime. The documentation workflow does not require private application secrets.

## Data coverage and limitations

Gitometry works with information made available through GitHub. The completeness and freshness of individual insights depend on GitHub's APIs, rate limits, permissions and visibility settings.

- Contribution summaries follow GitHub's contribution model; they are not a complete record of every development activity.
- Some repository statistics may be delayed or unavailable while GitHub processes them.
- Public event feeds cover recent activity and should not be treated as a complete historical archive.
- Profile-level summaries may be based on a subset of public repositories.
- Private contribution visibility depends on the account owner's settings and the authorization available to the hosted application.
- Missing upstream information should be treated as unavailable, not automatically as zero.

Raw GitHub facts and Gitometry-calculated summaries are not the same thing. Profile fields, repository metadata and public events originate from GitHub; streaks, totals, distributions, comparisons and visual summaries may be calculated or aggregated by Gitometry from the data available to it. Some repository-derived totals may reflect an analyzed sample rather than every repository on an account.

Gitometry does not make private repository contents public. It is intended for exploration and presentation, not as a ranking or assessment of developer ability.

## Frequently asked questions

**Is Gitometry an official GitHub product?**

No. Gitometry is an independent project that uses GitHub APIs to work with data made available under GitHub's access and visibility rules.

**Can I explore another GitHub profile?**

Yes. The application supports exploring public GitHub profiles, subject to API availability, rate limits and visibility restrictions.

**Does Gitometry expose private repositories?**

No. Gitometry does not make private repository content public. Private contribution information is subject to the profile owner's settings and the permissions available to the hosted application.

**Are contribution metrics a measure of developer skill?**

No. They are descriptive signals about activity and public work, not a ranking or assessment of a developer's ability.

**Can I self-host Gitometry using this repository?**

No. This repository contains public-facing documentation, examples and supporting assets. It does not distribute the application's source code or self-hosting instructions.

## Community and project resources

- [Contribution guide](./CONTRIBUTING.md)
- [Changelog](./CHANGELOG.md)
- [Security policy](./SECURITY.md)
- [Code of conduct](./CODE_OF_CONDUCT.md)
- [Report a problem](https://github.com/ajay-bhojani/Gitometry-Project/issues/new/choose)

Suggestions, product feedback and issue reports are welcome through the [Gitometry-Project issue tracker](https://github.com/ajay-bhojani/Gitometry-Project/issues). When reporting an issue, include a clear description and relevant context. Do not post access tokens, private account information or other sensitive data.

Recommended GitHub Discussions categories are **Announcements**, **General**, **Questions & Help**, **Ideas & Suggestions**, and **Integrations & Showcase**. This is a recommendation only; it does not imply that Discussions are enabled in repository settings.

## License

The documentation and visual assets distributed in this repository are provided under the [MIT License](./LICENSE).

This license applies to the materials in this public repository only. It does not provide access to, or grant rights to, the separate Gitometry application source code.

## Acknowledgements

Gitometry builds on the work of the wider developer ecosystem, including the [GitHub APIs](https://docs.github.com/en/rest), [Next.js](https://nextjs.org/), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vitest](https://vitest.dev/), [Playwright](https://playwright.dev/) and [Vercel](https://vercel.com/).

---

<p align="center">
  <strong>Gitometry</strong><br>
  Built for developers who want to understand and share their GitHub journey.
</p>
