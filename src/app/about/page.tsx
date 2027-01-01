import { AVEDA_LOGO } from "@/lib/avedaLogo";
import { EJ_LOGO, EJ_LOGO_WIDTH, EJ_LOGO_HEIGHT } from "@/lib/ejLogo";

const POINTS = [
  {
    title: "Kind and patient",
    text: "Hi, I am EJ. I listen first, then I work. No rush, no pressure — just the service you want.",
  },
  {
    title: "At Mary's Hair Studio",
    text: "I am a licensed stylist in Austin. I now work at Mary's Hair Studio, 1508 Lavaca St, Austin, TX 78701.",
  },
  {
    title: "Services",
    text: "Men's haircuts, women's haircuts, kids' haircuts, shampoo & blow dry, perms, color, facials, manicures, pedicures, and waxing.",
  },
  {
    title: "Aveda products",
    text: "For facial services, we use Aveda products. Mary's is an Aveda salon. Aveda products have a naturally derived, plant-based image, feel gentle, and smell good. Ask EJ which product is good for your hair or skin.",
  },
  {
    title: "For kids too",
    text: "I am patient with kids. We go slow, we talk, and you feel comfortable.",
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
          <a className="brand brand-with-logo" href="/" aria-label="EJ Cuts home">
            <img
              className="ej-logo-header"
              src={EJ_LOGO}
              alt="EJ Cuts"
              width={EJ_LOGO_WIDTH}
              height={EJ_LOGO_HEIGHT}
            />
          </a>
          <nav>
            <a href="/">Home</a>
            <a href="/#services">Services</a>
            <a href="/#book">Book</a>
          <a href="/#parking">Parking</a>
            <a href="/#faq">FAQ</a>
          </nav>
        </div>
      </header>

      <main>
        <section>
          <div className="wrap">
            <h2>About EJ</h2>
            <p className="lede">
              EJ at Mary&apos;s Hair Studio, 1508 Lavaca St, Austin, TX
              78701. Monday, Wednesday, Thursday, and Friday 9am-5pm.
              Saturday 9am-4pm. Tuesday off. Sunday closed. Closed
              January 1, July 4, Thanksgiving Day, Christmas Day, and
              Easter Day.
            </p>
            <div className="cards">
              {POINTS.map((point) => (
                <article className="card" key={point.title}>
                  {point.title === "Aveda products" ? (
                    <div className="aveda-logo-card">
                      <img
                        className="aveda-logo"
                        src={AVEDA_LOGO}
                        alt="Aveda logo"
                        width={960}
                        height={360}
                      />
                    </div>
                  ) : null}
                  <h3>{point.title}</h3>
                  <p>{point.text}</p>
                </article>
              ))}
            </div>
            <p style={{ marginTop: 32 }}>
              <a
                className="button"
                href="https://calendar.app.google/Bu9K49zTCfC7PbB87"
              >
                Book on Google Calendar
              </a>{" "}
              <a className="button" href="tel:+15124777068">
                Call Mary&apos;s (512) 477-7068
              </a>
            </p>
            <p>When you call, please ask for EJ.</p>
            <div className="parking-box">
              <h3>Map &amp; Parking</h3>
              <p>
                Mary&apos;s Hair Studio, 1508 Lavaca St, Austin, TX 78701.
                Client parking available by the garage exit on 16th St.
                Look for Mary&apos;s Hair Studio signs. Please call{" "}
                <a href="tel:+15124777068">(512) 477-7068</a> for
                directions.
              </p>
              <p>
                <a
                  className="button"
                  href="https://www.google.com/maps/search/?api=1&query=Mary%27s+Hair+Studio+1508+Lavaca+St+Austin+TX+78701"
                >
                  Get Directions on Google Maps
                </a>{" "}
                <a
                  className="button"
                  href="https://www.instagram.com/j.j.sola"
                >
                  See EJ&apos;s work on Instagram @j.j.sola
                </a>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site">
        <div className="wrap">
          <span>EJ Cuts. EJ at Mary&apos;s Hair Studio.</span>
          <span>1508 Lavaca St, Austin, TX 78701.</span>
          <span>
            <a href="https://www.instagram.com/j.j.sola">
              Instagram @j.j.sola
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
