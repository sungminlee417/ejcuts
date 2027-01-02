import { getContent } from "@/lib/getContent";
import BookingForm from "./BookingForm";
import { EJ_LOGO, EJ_LOGO_WIDTH, EJ_LOGO_HEIGHT } from "@/lib/ejLogo";
import { PLUMERIA } from "@/lib/plumeria";
import { PLUMERIA_LEAVES } from "@/lib/plumeriaLeaves";

export default async function HomePage() {
  const content = await getContent();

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
            <a href="#services">Services</a>
            <a href="/about">About</a>
            <a href="#book">Book</a>
            <a href="#parking">Parking</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      <main>
        <div className="hero">
          <img
            className="hero-leaves"
            src={PLUMERIA_LEAVES}
            alt=""
            aria-hidden="true"
          />
          <img
            className="hero-leaves-right"
            src={PLUMERIA_LEAVES}
            alt=""
            aria-hidden="true"
          />
          <div className="wrap hero-inner">
            <img
              className="ej-logo-hero"
              src={EJ_LOGO}
              alt="EJ logo — scissors, face, and leaves"
              width={EJ_LOGO_WIDTH}
              height={EJ_LOGO_HEIGHT}
            />
            <div className="tagline">{content.tagline}</div>
            <p>{content.heroSubheading}</p>
          </div>
        </div>

        <section id="services">
          <div className="wrap">
            <h2>Services</h2>
            <p className="lede">
              Services by EJ at Mary&apos;s Hair Studio. Prices can change
              by hair length and density. Please call Mary&apos;s to
              confirm your price.
            </p>
            <div className="cards">
              {content.services.map((service) => (
                <article className="card" key={service.name}>
                  <h3>{service.name}</h3>
                  <div className="price">{service.price}</div>
                  <details>
                    <summary>More about this service</summary>
                    <p>{service.description}</p>
                  </details>
                  <a className="book-link" href="#book">
                    Book
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="aveda" className="flower-section">
          <img
            className="section-flower"
            src={PLUMERIA}
            alt=""
            aria-hidden="true"
          />
          <div className="wrap flower-section-inner">
            <div>
              <h2>Aveda Products</h2>
              <p className="lede">
                At Mary&apos;s Hair Studio, EJ uses Aveda products for hair
                and facial services. For facial products, we use Aveda.
                Aveda products have a naturally derived, plant-based image.
                They feel gentle and smell good. Ask EJ which product is
                good for your hair or skin.
              </p>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="wrap">
            <h2>{content.aboutHeading}</h2>
            <div
              style={{
                display: "flex",
                gap: 28,
                alignItems: "flex-start",
                flexWrap: "wrap",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", flexShrink: 0 }}>
                <img
                src="data:image/jpeg;base64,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"
              alt="EJ, licensed hair stylist"
              style={{
                width: 180,
                height: 180,
                objectFit: "cover",
                borderRadius: "50%",
                border: "4px solid var(--white)",
                  margin: "8px 0 20px",
                  flexShrink: 0,
                  }}
                />
                <div>
                  <a className="button" href="/about">
                    More about EJ
                  </a>
                </div>
              </div>
              <p className="lede" style={{ flex: 1, minWidth: 260 }}>
                {content.aboutBody}
              </p>
            </div>
          </div>
        </section>

        <section id="book">
          <div className="wrap two-col">
            <div>
              <h2>Book here</h2>
              <p className="lede">
                Two ways to book: book on Google Calendar, or call
                Mary&apos;s Hair Studio and ask for EJ.
              </p>
              <p>
                <a className="button" href={content.bookingUrl}>
                  Book on Google Calendar
                </a>{" "}
                <a className="button" href="tel:+15124777068">
                  Call Mary&apos;s (512) 477-7068
                </a>
              </p>
              <p>{content.location}</p>
              <p>Phone: {content.phone} — ask for EJ</p>
              <h3>EJ&apos;s hours</h3>
              {content.hours.map((hour) => (
                <p key={hour.days}>
                  {hour.days}: {hour.time}
                </p>
              ))}
              <p>
                <a className="button" href="https://www.instagram.com/j.j.sola">
                  See EJ&apos;s work on Instagram @j.j.sola
                </a>
              </p>
            </div>
            <BookingForm />
          </div>
        </section>

        <section id="parking">
          <div className="wrap">
            <h2>Map &amp; Parking</h2>
            <p className="lede">
              Mary&apos;s Hair Studio, 1508 Lavaca St, Austin, TX 78701.
            </p>
            <div className="parking-box">
              <p>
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
                <a className="button" href="tel:+15124777068">
                  Call Mary&apos;s (512) 477-7068
                </a>
              </p>
            </div>
          </div>
        </section>

        <section id="faq">
          <div className="wrap">
            <h2>Questions</h2>
            {content.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer className="site">
        <div className="wrap">
          <span>
            {content.brandName}. {content.tagline}.
          </span>
          <span>Licensed stylist in Austin, Texas.</span>
          <span>
            <a href="https://www.instagram.com/j.j.sola">
              See EJ&apos;s work on Instagram @j.j.sola
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
