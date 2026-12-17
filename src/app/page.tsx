import { getContent } from "@/lib/getContent";
import BookingForm from "./BookingForm";

export default async function HomePage() {
  const content = await getContent();

  return (
    <>
      <header className="site">
        <div className="wrap">
          <a className="brand" href="/">
            EJ <span>Cuts</span>
          </a>
          <nav>
            <a href="#services">Services</a>
            <a href="#about">About</a>
            <a href="#book">Book</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      <main>
        <div className="hero wrap">
          <div className="tagline">{content.tagline}</div>
          <h1>{content.heroHeading}</h1>
          <p>{content.heroSubheading}</p>
          <a className="button" href="#book">
            Book a haircut
          </a>
        </div>

        <section id="services">
          <div className="wrap">
            <h2>Services</h2>
            <p className="lede">
              New clients get $5 off the first haircut. Bring a neighbor
              and you both get $5 off. Your 12th haircut is free.
            </p>
            <div className="cards">
              {content.services.map((service) => (
                <article className="card" key={service.name}>
                  <h3>{service.name}</h3>
                  <p>{service.description}</p>
                  <div className="meta">
                    <span className="price">{service.price}</span>
                    <span>{service.duration}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="about">
          <div className="wrap">
            <h2>{content.aboutHeading}</h2>
            <p className="lede">{content.aboutBody}</p>
          </div>
        </section>

        <section id="book">
          <div className="wrap two-col">
            <div>
              <h2>Book here</h2>
              <p className="lede">
                Book right here on this website. Fill in the form and tap
                the button — it opens a text message to EJ with your
                booking ready. Just press send.
              </p>
              <p>{content.location}</p>
              <p>Phone: {content.phone}</p>
              {content.instagramUrl ? (
                <p>
                  See haircut photos on{" "}
                  <a href={content.instagramUrl}>Instagram @j.j.sola</a>
                </p>
              ) : null}
            </div>
            <BookingForm />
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
        </div>
      </footer>
    </>
  );
}
