# Errors and troubleshooting

Gitometry routes can return non-success responses when a request is invalid or upstream data is unavailable. Error wording can change; handle HTTP status classes and provide a retry or fallback.

| Problem | Check | Suggested handling |
|---|---|---|
| Missing or invalid username | Confirm spelling and GitHub username format. | Correct the username before retrying. |
| Invalid card kind | Use `static` or `animated`. | Choose a documented value. |
| Invalid design | Use ID `01`–`25`. | Select from [DEMOS.md](../DEMOS.md). |
| Unsupported palette | Check the exact palette ID. | Use one of the 25 IDs in [PARAMETERS.md](./PARAMETERS.md). |
| Invalid timezone | Use an IANA ID such as `UTC` or `Asia/Kolkata`. | URL-encode the value and retry. |
| Profile unavailable | Account may be missing, inaccessible, or GitHub may be unavailable. | Confirm public visibility and retry later. |
| Missing contribution data | GitHub may not expose the requested history or permissions. | Treat it as unavailable, not automatically zero. |
| GitHub rate limit | Upstream requests may be throttled. | Wait before retrying; avoid tight loops. |
| Temporary service failure | An upstream dependency or route may be unavailable. | Retry with backoff and show a fallback. |
| SVG not rendered | Destination may block remote SVG or animation. | Test the URL directly; try a static card. |
| Invalid request | Check HTTP method and query names. | Use GET and documented parameters. |

## Safe client behavior

1. Check the HTTP response before treating the body as SVG or JSON.
2. For image embeds, provide a fallback link; a JSON error cannot display as a useful card.
3. For throttling and temporary failures, use exponential backoff with jitter and a maximum retry count.
4. Never expose tokens or credentials in browser code or issue reports.
5. Do not interpret missing values as zero unless the response explicitly defines zero.

See [API.md](./API.md), [PARAMETERS.md](./PARAMETERS.md), and [FAQ.md](./FAQ.md). For a persistent public API problem, open an [API issue](https://github.com/ajay-bhojani/Gitometry-Project/issues/new?template=api_issue.yml) with redacted request details. Never include authorization headers or private user data.
