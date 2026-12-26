const cardUrl =
  "https://gitometry.vercel.app/api/card-library?username=ajay-bhojani&kind=animated&design=09&palette=arctic&timezone=UTC";

export default function ProfileCard() {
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
