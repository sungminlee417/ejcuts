import { getContent } from "@/lib/getContent";

export default async function HomePage() {
  const content = await getContent();
  const bookingReady = Boolean(content.bookingUrl);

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
            <a href="#visit">Visit</a>
            <a href="#faq">FAQ</a>
          </nav>
        </div>
      </header>

      <main>
        <div className="hero wrap">
          <div className="tagline">{content.tagline}</div>
          <h1>{content.heroHeading}</h1>
          <p>{content.heroSubheading}</p>
          {bookingReady ? (
            <a className="button" href={content.bookingUrl}>
              Book an appointment
            </a>
          ) : (
            <span className="button disabled">Booking link coming soon</span>
          )}
        </div>

        <section id="services">
          <div className="wrap">
            <h2>Services</h2>
            <p className="lede">
              [Placeholder services. Confirm service names, prices, and
              durations with EJ before launch.]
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
          <div className="wrap two-col">
            <div>
              <h2>{content.aboutHeading}</h2>
              <p className="lede">{content.aboutBody}</p>
            </div>
            <div className="photo-placeholder">
              [Photo of EJ to be added in Sanity Studio]
            </div>
          </div>
        </section>

        <section id="gallery">
          <div className="wrap">
            <h2>Recent work</h2>
            <p className="lede">
              [Gallery placeholder. Add real haircut photos in Sanity Studio.
              No stock or AI photos presented as EJ&apos;s work.]
            </p>
            <div className="cards">
              <div className="photo-placeholder">[Photo 1 to be added]</div>
              <div className="photo-placeholder">[Photo 2 to be added]</div>
              <div className="photo-placeholder">[Photo 3 to be added]</div>
            </div>
          </div>
        </section>

        <section id="visit">
          <div className="wrap two-col">
            <div>
              <h2>Visit</h2>
              <p className="lede">{content.location}</p>
              <p>Phone: {content.phone}</p>
              <p>Email: {content.email}</p>
              {content.instagramUrl ? (
                <p>
                  <a href={content.instagramUrl}>Instagram</a>
                </p>
              ) : (
                <p>[Instagram link to be added]</p>
              )}
            </div>
            <div>
              <h2>Hours</h2>
              <table className="hours">
                <tbody>
                  {content.hours.map((row) => (
                    <tr key={row.days}>
                      <td>{row.days}</td>
                      <td>{row.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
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
          <span>{content.brandName}. {content.tagline}.</span>
          <span>[Placeholder site, content to be confirmed before launch]</span>
        </div>
      </footer>
    </>
  );
}
