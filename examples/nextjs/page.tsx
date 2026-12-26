export default function Page() {
  const cardUrl =
    "https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=static&design=16&palette=blueprint&timezone=Asia%2FKolkata";

  return (
    <main>
      <h1>Gitometry card integration</h1>
      {/* Hosted SVG: no GitHub token or SDK is needed in the browser. */}
      <img
        src={cardUrl}
        alt="Gitometry profile card for ajay-bhojani"
        width={720}
        height={420}
        style={{ display: "block", width: "100%", maxWidth: 720, height: "auto" }}
      />
      <p><a href="https://gitometry.vercel.app/cards">Browse the card gallery</a></p>
    </main>
  );
}
