# Integration guide

Gitometry hosts SVG profile cards that can be embedded in GitHub READMEs and websites. This guide covers the public card-library interface, not the private application source. Browse the [live gallery](https://gitometry.vercel.app/cards) and [50-card catalogue](../DEMOS.md).

## GitHub README

Static card:

```md
[![Gitometry profile card](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=01&palette=paper&timezone=UTC)](https://gitometry.vercel.app/cards)
```

Animated card:

```md
![Gitometry animated profile card](https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=01&palette=carbon&timezone=Asia%2FKolkata)
```

Change `kind`, `design`, and `palette` using the values in [PARAMETERS.md](./PARAMETERS.md). Every example uses `ajay-bhojani`.

## HTML

```html
<a href="https://gitometry.vercel.app/cards">
  <img
    src="https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=07&palette=blueprint&timezone=UTC"
    alt="Gitometry contribution profile card for ajay-bhojani"
    width="720"
    loading="lazy"
    decoding="async"
  />
</a>
```

Responsive CSS:

```css
.gitometry-card {
  display: block;
  width: 100%;
  max-width: 720px;
  height: auto;
}
```

## React

A standard image element is sufficient; no SDK or package is required.

```jsx
const cardUrl =
  "https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=09&palette=arctic&timezone=UTC";

export function GitometryCard() {
  return (
    <a href="https://gitometry.vercel.app/cards">
      <img
        src={cardUrl}
        alt="Animated Gitometry profile card for ajay-bhojani"
        loading="lazy"
        decoding="async"
        style={{ display: "block", width: "100%", maxWidth: 720, height: "auto" }}
      />
    </a>
  );
}
```

## Next.js

Use the hosted SVG directly. A plain `img` element avoids requiring a local remote-image configuration.

```tsx
export default function ProfilePage() {
  const src =
    "https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=16&palette=blueprint&timezone=Asia%2FKolkata";

  return (
    <main>
      <h1>Developer profile</h1>
      <img
        src={src}
        alt="Gitometry developer profile card for ajay-bhojani"
        width={720}
        height={420}
        style={{ width: "100%", maxWidth: 720, height: "auto" }}
      />
    </main>
  );
}
```

The width and height above are layout hints; the chosen design may have a different aspect ratio. If using `next/image`, configure the remote host according to your Next.js version.

## URL encoding

Build query strings with `URLSearchParams` instead of concatenating untrusted values:

```js
const params = new URLSearchParams({
  username: "ajay-bhojani",
  kind: "static",
  design: "01",
  palette: "paper",
  timezone: "Asia/Kolkata",
});
const src = `https://gitometry.vercel.app/api/card-library?${params.toString()}`;
```

## Rendering, fallbacks, and caching

- SVG is widely supported, but some Markdown hosts sanitize remote SVG or disable animation.
- Animated cards may appear as still images or fail to render on some platforms. Test before publishing.
- Prefer a static design where SVG animation is unsupported.
- Use meaningful alt text and a fallback link or local image if the service is unavailable.
- Load images lazily where possible. Avoid dozens of unique cards on one page and repeated forced refreshes.
- The card-library route advertises shared caching on successful SVG responses. Let normal browser/CDN caching work.

The service depends on GitHub data and can be temporarily unavailable or rate-limited. Do not assume unlimited requests.

## Verification note

Examples follow the reviewed card-library route contract and parameter validation. The deployed host could not be reached by the available inspection tools during this documentation pass; test rendering on the target platform before relying on a specific visual result.
