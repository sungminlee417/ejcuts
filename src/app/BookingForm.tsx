"use client";

import { useState } from "react";

const SERVICES = [
  "EJ Classic Cut — $35",
  "Zero Fade — $45",
  "EJ Long Cut — $45",
  "Senior Neighbor Cut (65+) — $30",
  "Easy Buzz — $30",
  "Little Neighbor Cut (kids) — $30",
  "Women's Style Cut — $60",
  "Beard Clean-Up — $20",
  "Haircut + Beard Clean-Up Combo — $50",
];

export default function BookingForm() {
  const [name, setName] = useState("");
  const [service, setService] = useState(SERVICES[0]);
  const [when, setWhen] = useState("");
  const [note, setNote] = useState("");

  function book() {
    const lines = [
      `Hi EJ! I want to book a haircut.`,
      `Name: ${name || "-"}`,
      `Service: ${service}`,
      `Preferred day/time: ${when || "-"}`,
    ];
    if (note.trim()) lines.push(`Note: ${note.trim()}`);
    const body = encodeURIComponent(lines.join("\n"));
    window.location.href = `sms:+19083312387?&body=${body}`;
  }

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "12px 14px",
    margin: "6px 0 16px",
    border: "1px solid var(--line)",
    borderRadius: 10,
    background: "var(--white)",
    color: "var(--ink)",
    fontSize: 16,
    fontFamily: "inherit",
  };

  return (
    <div style={{ maxWidth: 520 }}>
      <label>
        Your name
        <input
          style={inputStyle}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
      </label>
      <label>
        Service
        <select
          style={inputStyle}
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          {SERVICES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </label>
      <label>
        Preferred day and time
        <input
          style={inputStyle}
          value={when}
          onChange={(e) => setWhen(e.target.value)}
          placeholder="Example: Saturday 2pm"
        />
      </label>
      <label>
        Note (optional)
        <input
          style={inputStyle}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Anything EJ should know?"
        />
      </label>
      <button type="button" className="button" onClick={book}>
        Book by text message
      </button>
      <p style={{ color: "var(--muted)", fontSize: 14 }}>
        Tapping the button opens a text message to EJ with your booking
        filled in. Just press send. EJ will reply to confirm your time.
      </p>
    </div>
  );
}
