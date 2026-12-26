# Rate limits and availability

Gitometry is a hosted service that depends on GitHub APIs. Requests may be constrained by both Gitometry's service protections and GitHub's upstream limits.

## What to expect

- Public access does not mean unlimited or guaranteed access.
- Many unique usernames or card variants requested in a short period may be throttled.
- GitHub can limit requests independently of Gitometry.
- Temporary upstream outages, permission changes, and unavailable profile data affect results.
- Public event feeds and contribution data have their own coverage limits.

## Caching

The reviewed card-library route advertises shared caching for successful SVG responses, with a 15-minute freshness window and stale-while-revalidate allowance. Other routes may use different policies; see [API.md](./API.md). Do not routinely add cache-busting parameters or force-refresh. Error responses should not be treated as successful cached content.

## Client recommendations

- Load cards lazily below the fold.
- Reuse the same URL when username and options have not changed.
- Avoid rendering dozens of unique cards simultaneously.
- Do not poll endpoints continuously.
- On throttling or temporary failure, wait before retrying and use exponential backoff with jitter.
- Provide a static fallback, link, or explanatory message if an image fails.

## Published limits

This documentation does not publish numeric service thresholds or private operational configuration. Limits may change to protect reliability. No unlimited-request guarantee is made.

If normal, low-volume usage is consistently throttled, report the endpoint, approximate time, and a redacted request URL through the [issue tracker](https://github.com/ajay-bhojani/Gitometry-Project/issues). Never include authorization headers, tokens, or private account data.
