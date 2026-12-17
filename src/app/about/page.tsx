const POINTS = [
  {
    title: "Short and kind",
    text: "Hi, I am EJ. I love cutting hair. I listen first, then I cut. No rush, no pressure — just the haircut you want.",
  },
  {
    title: "Experience",
    text: "I am a licensed stylist with years of experience in Austin shops. Now I bring the shop to your home.",
  },
  {
    title: "For neighbors",
    text: "I live in Austin, and I cut hair for my neighbors. Friendly, careful, and easy — right at your home.",
  },
  {
    title: "For seniors and kids",
    text: "I am patient with seniors and kids. We go slow, we talk, and you feel comfortable.",
  },
  {
    title: "Skill",
    text: "Fades, classic cuts, long hair, beard trims — I take my time and check every detail before I finish.",
  },
  {
    title: "Simple promise",
    text: "You tell me what you want. I listen. I do it right. If you are not happy, tell me and I fix it.",
  },
];

export default function AboutPage() {
  return (
    <>
      <header className="site">
        <div className="wrap">
          <nav>
            <a href="/">Home</a>
            <a href="/#services">Services</a>
            <a href="/#book">Book</a>
            <a href="/#faq">FAQ</a>
          </nav>
        </div>
      </header>

      <main>
        <section>
          <div className="wrap">
            <h2>About EJ</h2>
            <div className="cards">
              {POINTS.map((point, i) => (
                <article className="card" key={point.title}>
                  <h3>
                    {i + 1}. {point.title}
                  </h3>
                  <p>{point.text}</p>
                </article>
              ))}
            </div>
            <p style={{ marginTop: 32 }}>
              <a
                className="button"
                href="https://calendar.app.google/Bu9K49zTCfC7PbB87"
              >
                Book a haircut
              </a>
            </p>
          </div>
        </section>
      </main>

      <footer className="site">
        <div className="wrap">
          <span>EJ Cuts. Licensed hair stylist — I come to your home.</span>
          <span>Licensed stylist in Austin, Texas.</span>
        </div>
      </footer>
    </>
  );
}
