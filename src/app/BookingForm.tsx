export default function BookingForm() {
  return (
    <div style={{ maxWidth: 520 }}>
      <h3>Two ways to book</h3>
      <p>
        <a
          className="button"
          href="https://calendar.app.google/Bu9K49zTCfC7PbB87"
        >
          Book on Google Calendar
        </a>
      </p>
      <p>
        <a className="button" href="tel:+15124777068">
          Call Mary&apos;s (512) 477-7068
        </a>
      </p>
      <p style={{ color: "var(--muted)", fontSize: 14 }}>
        When you call, please ask for EJ. EJ is at Mary&apos;s Hair Studio,
        1508 Lavaca St, Austin, TX 78701.
      </p>
    </div>
  );
}
