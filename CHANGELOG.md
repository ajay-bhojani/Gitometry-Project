# Changelog

All notable changes to **Gitometry-Project** are documented in this file.

This changelog follows the structure of [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and uses ISO 8601 dates (`YYYY-MM-DD`). It covers this public documentation repository only; it does not describe releases or changes to the separately maintained Gitometry application.

## [Unreleased]

_No changes recorded yet._

## [2026-12-26]

### Added

- Established the public repository as the documentation, integration, card-demo, and community resource hub for Gitometry.
- Added product and technical documentation:
  - API reference.
  - Integration guide.
  - Card parameter reference.
  - Errors and troubleshooting guide.
  - Rate-limit and availability guidance.
  - Frequently asked questions.
- Added the card catalogue covering 50 designs, including static and animated examples, with palette and usage information.
- Added integration examples for plain HTML, React, Next.js, and Markdown.
- Added `examples/README.md` to explain the purpose, structure, configuration, and use of the integration examples.
- Added repository contribution, code of conduct, and security guidance.
- Added the public documentation checks workflow. It validates required documentation files, parses SVG assets, and checks for whitespace errors.
- Added the Gitometry README banner and guidance for adding verified product screenshots.

### Changed

- Updated the root README with navigation to the documentation, examples, card catalogue, and community resources.
- Scoped the documentation status badge to the `main` branch and the workflow in this public repository.

### Security

- Documented that the public repository does not contain the private application source code, deployment secrets, or a self-hosting package.
- Configured the documentation workflow with read-only repository permissions and disabled persisted checkout credentials.

### License

- Clarified that the repository's MIT License applies only to the documentation and assets distributed in this public repository, not to the separately maintained private application source code.
