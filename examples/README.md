# 🧩 Gitometry Integration Examples

This folder contains small, practical examples showing how to display **Gitometry-generated GitHub profile cards** in different environments.

Gitometry serves the card as a hosted image (SVG), so you can embed it in a website, React component, Next.js page, or Markdown document without installing an SDK or exposing a GitHub token in the browser.

> These examples demonstrate how to **consume Gitometry's hosted card endpoint**. They are integration references, not the source code for the Gitometry application.

## 📁 What's included?

| Folder | File | What it demonstrates |
| --- | --- | --- |
| [html/](./html/profile-card.html) | `profile-card.html` | Embedding a responsive card in a plain HTML page. |
| [react/](./react/ProfileCard.jsx) | `ProfileCard.jsx` | Wrapping the card image in a reusable React component. |
| [nextjs/](./nextjs/page.tsx) | `page.tsx` | Rendering a hosted card from a Next.js page. |
| [markdown/](./markdown/README.md) | `README.md` | Embedding a card in a GitHub profile README or another Markdown document. |

## 🚀 How to use an example

1. Open the folder for the technology used by your project.
2. Copy the relevant snippet into your project (or use the file as a starting point).
3. Replace the sample GitHub username `ajay-bhojani` with the GitHub username whose card you want to display.
4. Adjust the card options in the image URL to choose a design, palette, card type, and timezone.
5. Run your project and confirm that the card loads. You can also open the image URL directly in a browser to inspect the generated card.

The examples use the hosted Gitometry endpoint:

```text
https://gitometry.vercel.app/api/card-library
```

## ⚙️ Understanding the card URL

The examples use query parameters to configure the generated card. For example:

```text
https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=07&palette=blueprint&timezone=UTC
```

| Parameter | Purpose | Example |
| --- | --- | --- |
| `username` | GitHub account to display. | `ajay-bhojani` |
| `kind` | Card rendering type. | `static` or `animated` |
| `design` | Card design identifier. | `07` |
| `palette` | Visual color palette identifier. | `blueprint` |
| `timezone` | Timezone used for time-related values. URL-encode values when needed. | `UTC`, `Asia%2FKolkata` |

Use the parameter values supported by the current Gitometry card gallery and API documentation. The examples show sample configurations; they are not a complete list of every available design or palette.

## 🖼️ Static vs. animated cards

- **Static:** A good default for broad compatibility, including Markdown platforms that restrict animation.
- **Animated:** Adds motion where the host platform and image renderer support animated SVG. Some platforms may display only a static frame or restrict animation.

To switch the examples, change `kind=static` to `kind=animated` (or the reverse) in the card URL.

## 🧰 Notes by environment

### Plain HTML

Use the `html/profile-card.html` file as a standalone starting point. It uses a normal `<img>` element and responsive sizing, so no JavaScript framework is required.

### React

Import or copy the component from `react/ProfileCard.jsx` into your React application, then render `<ProfileCard />` wherever the card should appear. You can move the URL into a component prop if you want to reuse the component for different GitHub usernames or card configurations.

### Next.js

Use the example in a page or route appropriate to your Next.js project structure. It renders a regular image element pointing to Gitometry's hosted endpoint; it does not require a client component.

### Markdown / GitHub profile README

Copy the Markdown image link from `markdown/README.md` into your profile README. The image is clickable and opens the Gitometry card gallery.

## 🔒 Security and implementation guidance

- The examples request a publicly hosted card image; they do not require a GitHub personal access token in frontend code.
- Do not add API keys, access tokens, or other secrets to these examples.
- Keep descriptive `alt` text for accessibility.
- Use responsive image sizing so cards fit smaller screens.
- If a card does not load, open its image URL directly and check the username and supported query parameter values.

## 📚 Related documentation

- [Gitometry application](https://gitometry.vercel.app)
- [Card gallery](https://gitometry.vercel.app/cards)
- [Card demos and catalogue](../DEMOS.md)
- [API documentation](../docs/API.md)
- [Integration guide](../docs/INTEGRATION.md)
- [Parameter reference](../docs/PARAMETERS.md)

---

**Purpose of this directory:** help developers understand and quickly integrate Gitometry cards into their own websites, applications, and Markdown profiles using copyable examples.
