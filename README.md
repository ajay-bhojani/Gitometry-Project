<p align="center">
  <img src="./public/gitometry-readme-banner.svg" alt="Gitometry — Measure your code. Understand your impact." width="100%">
</p>

<h1 align="center">📊 Gitometry</h1>

<p align="center"><strong>Measure your code. Understand your impact.</strong></p>

<p align="center">
  GitHub activity, with context. Explore developer analytics, repository insights, contribution history, and profile visuals in one place.
</p>

<p align="center">
  <a href="https://gitometry.vercel.app"><strong>Explore Gitometry</strong></a>
  &nbsp;·&nbsp;
  <a href="https://gitometry.vercel.app/demo">View Demo</a>
  &nbsp;·&nbsp;
  <a href="https://github.com/ajay-bhojani/Gitometry-Project/issues">Feedback &amp; Issues</a>
</p>

<p align="center">
  <a href="https://github.com/ajay-bhojani/Gitometry-Project/actions/workflows/docs.yml"><img src="https://github.com/ajay-bhojani/Gitometry-Project/actions/workflows/docs.yml/badge.svg?branch=main" alt="Public documentation checks"></a>
  <a href="./LICENSE"><img src="https://img.shields.io/badge/License-MIT-blue.svg" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/Next.js-15-black?logo=next.js" alt="Next.js 15">
  <img src="https://img.shields.io/badge/React-19-149eca?logo=react" alt="React 19">
  <img src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript" alt="TypeScript 5">
  <img src="https://img.shields.io/badge/Node.js-24%20LTS-339933?logo=nodedotjs&logoColor=white" alt="Node.js 24 LTS">
</p>

---

## 📖 Overview

Gitometry is an independent GitHub analytics and developer-profile platform. It brings selected profile, repository, and contribution information together to help developers explore their public work, understand activity patterns, and present their developer journey.

Gitometry is designed around a simple idea: raw activity becomes more useful when it is presented with context. Whether reviewing contribution history, exploring repositories, comparing public profiles, or creating profile visuals, Gitometry provides a focused place to make that information easier to understand and share.

> Gitometry is an independent project and is not affiliated with, endorsed by, or an official product of GitHub.

## ✨ Features

### 👤 GitHub profile analytics

Explore profile-level information, contribution history, available activity metrics, and language summaries derived from public GitHub data.

### 📦 Repository insights

Discover public repositories, review repository details and available statistics, and explore repository-level information.

### 📝 README Studio

Build and organize a GitHub profile README using configurable content and exportable Markdown.

### 🎨 Profile cards and developer identity

Choose from 50 static and animated card designs, explore palette options, and create shareable developer identity visuals.

### 🕒 Activity timeline

Review recent public GitHub events in a chronological view. The public events feed is limited and is not a complete history.

### ⚖️ Profile comparison

Compare two public GitHub profiles using the activity and profile information available to Gitometry.

### 🎁 Gitometry Wrapped

Explore a year-based presentation of available contribution history. Coverage depends on GitHub data availability.

### 🖼️ Card gallery

Browse all supported designs in the [live card gallery](https://gitometry.vercel.app/cards) and the [complete catalogue](./DEMOS.md).

### 📈 Profile analytics

- Explore public GitHub profile information and repository summaries.
- Review contribution history, activity patterns, and available contribution metrics.
- Understand language distribution, stars, forks, and other public profile signals.
- Switch between supported GitHub usernames within the application.

### 📦 Repository insights

- Browse and search public repositories.
- Filter and sort repository results using available attributes.
- Review repository details, contributors, and activity statistics.
- Compare public repositories side by side.

### 📝 README Studio

- Create a GitHub profile README using configurable content sections.
- Organize profile information, featured repositories, and links.
- Edit generated Markdown and export the result for use on GitHub.

### 🪪 Profile cards and identity

- Explore a library of **50 profile card designs**, including static and animated styles.
- Personalize cards with a selection of colour palettes.
- Preview and create reusable profile visuals.
- Generate developer identity cards and export them as SVG or PNG.

### 🔄 Activity, comparison, and sharing

- Explore a timeline of recent public GitHub events.
- Compare public developer profiles using available profile and activity information.
- Create a year-based GitHub Wrapped summary from available contribution history.
- Share username-specific visual galleries and developer profile content.

## 🧩 Product areas

| Product area | Description |
| --- | --- |
| **Analytics** | A consolidated view of profile insights and contribution history. |
| **Repositories** | Discovery, repository details, and repository comparison. |
| **README Studio** | A configurable workspace for GitHub profile README creation. |
| **Cards** | Static and animated developer profile card designs. |
| **Identity** | Shareable developer identity visuals. |
| **Timeline** | Recent public GitHub activity and events. |
| **Compare** | Side-by-side public developer profile comparison. |
| **Wrapped** | A year-based summary of available GitHub contributions. |
| **Gallery** | Shareable visual collections associated with a GitHub username. |

## 🎯 Who is Gitometry for?

- **Developers** who want a clearer view of their public GitHub activity.
- **Open-source contributors** interested in exploring their work and contribution patterns.
- **Repository maintainers** who want an accessible overview of public repository information.
- **Students and job seekers** presenting projects and development activity.
- **Technical writers** and profile curators creating informative GitHub READMEs.

## 🗂️ Card demos and catalogue

The public [API reference](./docs/API.md), [integration guide](./docs/INTEGRATION.md), [parameter reference](./docs/PARAMETERS.md), and [FAQ](./docs/FAQ.md) explain how to use supported hosted interfaces.

Explore all **50 supported card designs**—25 static and 25 animated—with names, categories, descriptions, live SVG previews, and copy-ready embed examples in the [DEMOS.md catalogue](./DEMOS.md).

You can also browse and preview the collection in the [live card gallery](https://gitometry.vercel.app/cards).

## 🏗️ Repository purpose and architecture

> This repository contains the public documentation, supported integrations, examples, card demonstrations, and community resources for Gitometry. The application source code is maintained separately and is not included here.

The application source is maintained independently. This public repository is not a source mirror, application download, or self-hosting package. It does not contain deployment configuration, credentials, or private application components.

## 🚀 Explore the application

The hosted application is the primary way to experience Gitometry.

- **Website:** [gitometry.vercel.app](https://gitometry.vercel.app)
- **Demo:** [gitometry.vercel.app/demo](https://gitometry.vercel.app/demo)

The demo opens with a sample profile selection and lets visitors explore supported analytics and profile visuals.

## 🖼️ Screenshots

No genuine, current production screenshots were available for this update. We have not fabricated screenshots or used temporary external images. The [screenshots directory](./public/screenshots/README.md) describes how verified assets can be added. Until then, use the [live application](https://gitometry.vercel.app) and [card gallery](https://gitometry.vercel.app/cards).

## 🛠️ Technology

Gitometry is built with a modern web application stack:

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 |
| UI library | React 19 |
| Language | TypeScript 5 |
| Runtime | Node.js (version not specified here) |
| GitHub integration | GitHub REST API and GraphQL API |
| Testing | Vitest and Playwright |
| CI | GitHub Actions |
| Hosting | Vercel |

The workflow badge above reports checks for this public documentation repository only. It does not run or report the private application build, production deployment, or uptime. The public documentation workflow does not require private application secrets.

## 📡 Data coverage and limitations

Gitometry works with information made available through GitHub. The completeness and freshness of individual insights depend on GitHub's APIs, rate limits, permissions, and visibility settings.

Please keep the following in mind when interpreting results:

- Contribution summaries follow GitHub's contribution model; they are not a complete record of every development activity.
- Some repository statistics may be delayed or unavailable while GitHub processes them.
- Public event feeds cover recent activity and should not be treated as a complete historical archive.
- Profile-level summaries may be based on a subset of public repositories.
- Private contribution visibility depends on the account owner's settings and the authorization available to the application.
- Missing upstream information should be treated as unavailable, not automatically as zero.

Raw GitHub facts and Gitometry-calculated summaries are not the same thing. Profile fields, repository metadata, and public events originate from GitHub; streaks, totals, distributions, comparisons, and visual summaries may be calculated or aggregated by Gitometry from the data available to it. Some repository-derived totals may reflect an analyzed sample rather than every repository on an account.

Public contribution information is available according to GitHub's public data model. Private or internal contribution visibility depends on the profile owner's settings and the permissions available to the hosted application. Gitometry does not make private repository contents public. When an upstream value is missing or restricted, it should be treated as unavailable rather than silently interpreted as zero.

Gitometry is intended for exploration and presentation. Its metrics do not measure engineering ability, productivity, code quality, or professional experience.

## ❓ Frequently asked questions

**Is Gitometry an official GitHub product?**

No. Gitometry is an independent project that uses GitHub APIs to work with data made available under GitHub's access and visibility rules.

**Can I explore another GitHub profile?**

The application supports exploring public GitHub profiles, subject to API availability, rate limits, and visibility restrictions.

**Does Gitometry expose private repositories?**

Gitometry does not make private repository content public. Any private contribution information is subject to the profile owner's settings and the permissions available to the application.

**Are contribution metrics a measure of developer skill?**

No. They are descriptive signals about activity and public work, not a ranking or assessment of a developer's ability.

**Can I self-host Gitometry using this repository?**

No. This repository is a public project overview and contains the README and its supporting visual asset. It does not distribute the application's source code or self-hosting instructions.

## 🧭 Documentation and community navigation

- [Public API reference](./docs/API.md)
- [Integration guide](./docs/INTEGRATION.md)
- [Card parameters](./docs/PARAMETERS.md)
- [Errors and troubleshooting](./docs/ERRORS.md)
- [Rate limits and availability](./docs/RATE-LIMITS.md)
- [Frequently asked questions](./docs/FAQ.md)
- [Card demonstrations](./DEMOS.md)
- [Contribution guide](./CONTRIBUTING.md)
- [Changelog](./CHANGELOG.md)
- [Security policy](./SECURITY.md)
- [Report a problem](https://github.com/ajay-bhojani/Gitometry-Project/issues/new/choose)

Recommended GitHub Discussions categories: **Announcements**, **General**, **Questions & Help**, **Ideas & Suggestions**, and **Integrations & Showcase**. This document does not claim Discussions are enabled in repository settings.

## 💬 Feedback and support

Suggestions, product feedback, and issue reports are welcome through the [Gitometry-Project issue tracker](https://github.com/ajay-bhojani/Gitometry-Project/issues).

When reporting an issue, include a clear description and relevant context. Do not post access tokens, private account information, or other sensitive data.

## 📄 License

The documentation and visual assets distributed in this repository are provided under the [MIT License](./LICENSE).

This license applies to the materials in this public repository only. It does not provide access to, or grant rights to, the separate private Gitometry application source code.

## 🙏 Acknowledgements

Gitometry builds on the work of the wider developer ecosystem, including the [GitHub APIs](https://docs.github.com/en/rest), [Next.js](https://nextjs.org/), [React](https://react.dev/), [TypeScript](https://www.typescriptlang.org/), [Vitest](https://vitest.dev/), [Playwright](https://playwright.dev/), and [Vercel](https://vercel.com/).

---

<p align="center">
  <strong>Gitometry</strong><br>
  Built for developers who want to understand and share their GitHub journey.
</p>
