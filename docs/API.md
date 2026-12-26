# Public API reference

Base URL: `https://gitometry.vercel.app`. The route inventory and query validation were reviewed against the corresponding application route definitions. Live production probes could not be completed in this pass, so response schemas and sample JSON bodies are intentionally omitted where not verified.

All listed routes are GET routes.

| Endpoint | Purpose | Parameters | Success type |
|---|---|---|---|
| `/api/card` | Activity card or activity JSON | `username` required; `format`, `timezone`, `theme`, `layout`, `accent`, `lang`, `experience` optional | SVG; JSON when requested |
| `/api/profile-card` | Profile stats, languages, or streak card | `username` required; `type`, `theme`, `accent` optional | SVG |
| `/api/contributions` | Contribution history | `username` required | JSON |
| `/api/repositories` | Repository listing | `username` required; `after` optional cursor | JSON |
| `/api/profile` | Profile and repository-derived summary | `username` required | JSON |
| `/api/repository` | Individual repository details | `owner`, `repo` required | JSON |
| `/api/trophies` | Gitometry milestones | `username` required; `format`, `thresholds`, `onlyUnlocked`, `accent`, `theme` optional | SVG; JSON when requested |
| `/api/compare` | Compare two activity summaries | `a`, `b` required; `timezone` optional | JSON |
| `/api/timeline` | Recent public GitHub events | `username` required | JSON |
| `/api/card-library` | 50 static and animated card designs | `username` required; `kind`, `design`, `palette`, `timezone` optional | SVG |
| `/api/health` | Basic application health | None | JSON |
| `/api/status` | Application and upstream status summary | None | JSON |

## Card library

Request:

```http
GET /api/card-library?username=ajay-bhojani&kind=static&design=01&palette=paper&timezone=UTC
```

| Parameter | Required | Default | Accepted values |
|---|---:|---|---|
| `username` | Yes | — | Public GitHub username, 1–39 characters; letters, digits, and internal hyphens. |
| `kind` | No | `static` | `static` or `animated`. |
| `design` | No | `01` | `01` through `25`. |
| `palette` | No | `paper` | One of the 25 palette IDs in [PARAMETERS.md](./PARAMETERS.md). |
| `timezone` | No | `UTC` | Valid IANA timezone, up to 80 characters. |

Success content type is `image/svg+xml; charset=utf-8`. Successful responses advertise shared caching; errors are JSON and use no-store caching. Invalid parameters are rejected. Profile access failures, GitHub rate limits, temporary service unavailability, and upstream errors can also produce non-success responses. Handle the HTTP status rather than relying on exact message text.

Example Markdown:

```md
![Gitometry card](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=01&palette=paper&timezone=UTC)
```

## Other route notes

- **`/api/card`** — `username` required. Optional `format` (`svg` default or `json`), `timezone` (`UTC` default), `theme` (`forest` default), `layout` (`standard` default), `accent` (six-digit hex), `lang` (`en` default), and `experience` (supported visual experience). SVG or JSON according to format. Invalid options are rejected; profile and upstream failures can return non-success statuses.
- **`/api/profile-card`** — `username` required. Optional `type` (`stats`, `languages`, `streak`; default `stats`), `theme` (default `ocean`), `accent` (six-digit hex). Returns SVG. Requires the hosted GitHub integration to be available.
- **`/api/contributions`** — `username` required; returns JSON contribution history and contribution breakdown when available. Private/internal visibility depends on GitHub account settings and permissions.
- **`/api/repositories`** — `username` required; optional opaque `after` pagination cursor returned by the route. Returns JSON. Do not construct cursor values yourself.
- **`/api/profile`** — `username` required; returns JSON profile and analyzed repository summary. Some aggregates can be sample-based, not complete account-wide totals.
- **`/api/repository`** — `owner` and `repo` required; returns JSON for an accessible repository. Inaccessible and missing repositories may not be distinguishable.
- **`/api/trophies`** — `username` required. Optional `format` (`svg` default or `json`), `thresholds` (JSON-encoded integer threshold configuration, values 1–1,000,000), `onlyUnlocked` (`true` to filter), `accent` (six-digit hex), `theme` (default `ocean`). Gitometry milestones are not official GitHub awards.
- **`/api/compare`** — `a` and `b` required usernames; optional IANA `timezone` (default `UTC`). Returns JSON with the available summaries for both profiles.
- **`/api/timeline`** — `username` required; returns JSON derived from GitHub's recent public-events feed. It is not a complete history and excludes private events.
- **`/api/health`** — no query parameters; JSON health response. It does not guarantee every feature or upstream dependency is operational.
- **`/api/status`** — no query parameters; JSON summary of application and upstream dependency status. It is not an uptime SLA.

## Access and limitations

These hosted routes are intended for public use without a client-side GitHub token. Never place a personal access token in a URL, browser bundle, README, issue, or example. Public availability does not mean unrestricted access: Gitometry and GitHub may throttle requests.

GitHub visibility, permissions, contribution settings, upstream API coverage, and rate limits affect results. Missing data is not necessarily zero. The timeline represents recent public events only.

## Stability and verification

Documented parameters are the intended integration surface. Update documentation when parameters change and communicate deprecations before removal where practical. No `/api/v1` route is documented because no such versioned route is part of the reviewed inventory.

The route definitions were reviewed, but live production requests could not be completed during this pass. JSON response schemas, exact production headers for every route, and current live availability remain unverified. No fabricated response examples are included.
