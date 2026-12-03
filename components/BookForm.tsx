"use client";

import { useState } from "react";
import { APPOINTMENT_TYPES, DOCTORS, LOCATIONS, MESSAGE_MAX, validateRequest, type AppointmentRequest, type FieldErrors } from "@/lib/appointment";
import { PRACTICE } from "@/lib/site";

type Status = "idle" | "sending" | "success" | "error";

const empty: AppointmentRequest = {
  name: "",
  email: "",
  phone: "",
  doctor: DOCTORS[0],
  type: "",
  location: LOCATIONS[0],
  preferred_time: "",
  message: "",
  website: "", // honeypot: real people never see or fill this
};

const errStyle: React.CSSProperties = { marginTop: "6px", fontSize: "14px", fontWeight: 600, color: "#b3261e" };

/**
 * Appointment REQUEST form. It never books or confirms anything: on success it only says the office
 * will be in touch. Layout and copy are ported from design-reference/Book.html.
 */
export function BookForm() {
  const [v, setV] = useState<AppointmentRequest>(empty);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMsg, setServerMsg] = useState("");

  const set = (k: keyof AppointmentRequest) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setV((s) => ({ ...s, [k]: e.target.value }));

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateRequest(v);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    setServerMsg("");
    try {
      const res = await fetch("/api/appointment-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(v),
      });
      if (res.ok) {
        setStatus("success");
        setV(empty);
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { detail?: string; errors?: FieldErrors };
      if (data.errors) setErrors(data.errors);
      setServerMsg(
        res.status === 429
          ? `Too many requests from this connection. Please try again later or call ${PRACTICE.phone}.`
          : data.detail ?? `We could not send your request. Please call ${PRACTICE.phone}.`,
      );
      setStatus("error");
    } catch {
      setServerMsg(`We could not send your request. Please call ${PRACTICE.phone}.`);
      setStatus("error");
    }
  }

  const err = (k: keyof AppointmentRequest) =>
    errors[k] ? (
      <p id={`e-${k}`} role="alert" style={errStyle}>
        {errors[k]}
      </p>
    ) : null;
  const a11y = (k: keyof AppointmentRequest) => ({
    id: `f-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });

  return (
    <form
      className="fr in book-form"
      noValidate
      onSubmit={onSubmit}
      aria-label="Appointment request"
      style={{ gridColumn: "span 8", borderRadius: "44px", padding: "44px", boxSizing: "border-box", display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", gap: "22px", animationDelay: ".5s" }}
    >
      {/* honeypot, hidden from people and assistive tech */}
      <div aria-hidden="true" style={{ position: "absolute", left: "-10000px", width: "1px", height: "1px", overflow: "hidden" }}>
        <label htmlFor="f-website">Website</label>
        <input id="f-website" type="text" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} />
      </div>

      <div>
        <label htmlFor="f-name">Full name *</label>
        <input {...a11y("name")} className="f" type="text" autoComplete="name" required value={v.name} onChange={set("name")} />
        {err("name")}
      </div>
      <div>
        <label htmlFor="f-email">Email *</label>
        <input {...a11y("email")} className="f" type="email" autoComplete="email" required value={v.email} onChange={set("email")} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="f-phone">Phone *</label>
        <input {...a11y("phone")} className="f" type="tel" autoComplete="tel" required value={v.phone} onChange={set("phone")} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="f-doctor">Doctor</label>
        <select {...a11y("doctor")} className="f" value={v.doctor} onChange={set("doctor")}>
          {DOCTORS.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="f-type">Appointment type *</label>
        <select {...a11y("type")} className="f" required value={v.type} onChange={set("type")}>
          <option value="">Select a type</option>
          {APPOINTMENT_TYPES.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
        {err("type")}
      </div>
      <div>
        <label htmlFor="f-location">Location</label>
        <select {...a11y("location")} className="f" value={v.location} onChange={set("location")}>
          {LOCATIONS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </div>
      <div className="span-2" style={{ gridColumn: "span 2" }}>
        <label htmlFor="f-preferred_time">Preferred date and time</label>
        <input {...a11y("preferred_time")} className="f" type="datetime-local" aria-describedby="h-time" value={v.preferred_time} onChange={set("preferred_time")} />
        <p id="h-time" className="sm" style={{ marginTop: "6px", fontSize: "14px" }}>
          A preference only. The office will confirm an actual time with you.
        </p>
      </div>
      <div className="span-2" style={{ gridColumn: "span 2" }}>
        <label htmlFor="f-message">Message</label>
        <textarea
          {...a11y("message")}
          className="f"
          rows={4}
          maxLength={MESSAGE_MAX}
          aria-describedby={errors.message ? "e-message h-msg" : "h-msg"}
          value={v.message}
          onChange={set("message")}
        />
        <p id="h-msg" className="sm" style={{ marginTop: "6px", fontSize: "14px" }}>
          {v.message.length}/{MESSAGE_MAX}. Please do not include sensitive medical details.
        </p>
        {err("message")}
      </div>
      <div className="span-2" style={{ gridColumn: "span 2" }}>
        <button type="submit" className="btn bp" style={{ minWidth: "280px" }} disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? "Sending request…" : "Send appointment request "}
          {status !== "sending" && <span className="ar">→</span>}
        </button>
        <div aria-live="polite" role="status">
          {status === "success" && (
            <p className="form-ok" style={{ marginTop: "16px", fontSize: "17px", fontWeight: 600, color: "#14663a" }}>
              Request received. Our office will contact you to schedule.
            </p>
          )}
          {status === "error" && serverMsg && (
            <p style={{ ...errStyle, marginTop: "16px", fontSize: "16px" }}>{serverMsg}</p>
          )}
        </div>
        <p className="sm" style={{ marginTop: "16px" }}>
          This form sends a request to the office. It does not book or confirm an appointment, and no availability is shown. For urgent medical issues call 911.
        </p>
      </div>
    </form>
  );
}
