# Card library parameters

The hosted card endpoint is `https://gitometry.vercel.app/api/card-library`. Browse all designs in [DEMOS.md](../DEMOS.md) or the [live gallery](https://gitometry.vercel.app/cards).

| Parameter | Required | Default | Valid values |
|---|---:|---|---|
| `username` | Yes | — | Public GitHub username, 1–39 characters; letters, digits, and internal hyphens; no leading/trailing hyphen. |
| `kind` | No | `static` | `static` or `animated`. |
| `design` | No | `01` | Two-digit ID from `01` through `25`. |
| `palette` | No | `paper` | One of the 25 IDs below. |
| `timezone` | No | `UTC` | Valid IANA timezone identifier, up to 80 characters. |

## Palette IDs

`paper`, `carbon`, `cobalt`, `sage`, `terracotta`, `ice`, `plum`, `citrus`, `lagoon`, `rosewood`, `sand`, `ultramarine`, `mint`, `amber`, `arctic`, `orchid`, `moss`, `coral`, `steel`, `noir`, `lavender-mist`, `pine`, `copper`, `blueprint`, `berry`.

Palette is a supported request option, not a guarantee that every card is recoloured. Some designs retain their own art-directed colours.

## Timezones

Use an IANA timezone such as `UTC` or `Asia/Kolkata`. URL-encode values when building URLs dynamically. The timezone is validated by the service and affects date/time interpretation in the activity summary.

## Examples

```text
https://gitometry.vercel.app/api/card-library?username=ajay-bhojani
https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=01&palette=paper&timezone=UTC
https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=25&palette=carbon&timezone=Asia%2FKolkata
```

Invalid usernames, kinds, design IDs, palette IDs, and timezones receive a non-success response. Use the returned HTTP status for error handling; do not depend on exact message text. All optional parameters may be combined; omitted values use the defaults above.
