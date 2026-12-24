"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import { CheckCircle2, ClipboardList, Loader2, Send, X } from "lucide-react";
import { enquiryToText, validateEnquiry, type Enquiry } from "@/lib/enquiry";
import { useSelection } from "@/lib/selection";
import { useSite } from "@/components/SiteProvider";
import { whatsappLink } from "@/lib/content";
import { WhatsAppIcon } from "@/components/ui/Icons";

const empty: Enquiry = {
  name: "",
  phone: "",
  email: "",
  eventType: "",
  eventDate: "",
  guests: "",
  food: "Veg & non-veg",
  service: "Not sure yet",
  location: "",
  message: "",
  company: "",
};

/** Words in a service name that point to an event type. */
const hints = ["wedding", "birthday", "corporate", "daily", "biryani", "biriyani"];

export function EnquiryForm() {
  const content = useSite();
  const { business: site } = content;
  const { eventTypes } = content.contactPage;
  const [form, setForm] = useState<Enquiry>(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [waUrl, setWaUrl] = useState("");
  const selection = useSelection();
  const [scope, animateForm] = useAnimate();

  // Pre-select the event type when arriving from a service page (?event=…)
  useEffect(() => {
    const ev = new URLSearchParams(window.location.search).get("event")?.toLowerCase();
    if (!ev) return;
    // "Corporate & Daily Meals" is the daily one, so the last word that fits wins.
    const word = hints.filter((k) => ev.includes(k)).at(-1);
    const match = word && eventTypes.find((t) => t.toLowerCase().includes(word));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time sync from the URL on mount
    setForm((f) => ({ ...f, eventType: match || (eventTypes.includes("Other") ? "Other" : ""), message: match ? f.message : `Interested in: ${ev}` }));
  }, [eventTypes]);

  const set = (k: keyof Enquiry) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k])
      setErrors((prev) => {
        const next = { ...prev };
        delete next[k];
        return next;
      });
  };

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload: Enquiry = { ...form, dishes: selection.items.map((d) => d.name) };
    const errs = validateEnquiry(payload);
    setErrors(errs);
    if (Object.keys(errs).length) {
      animateForm(scope.current, { x: [0, -10, 9, -6, 4, 0] }, { duration: 0.4, ease: "easeInOut" });
      document.getElementById(`f-${Object.keys(errs)[0]}`)?.focus();
      return;
    }

    const url = whatsappLink(content, `Hello ARK Caterers! New catering enquiry:\n\n${enquiryToText(payload)}`);
    setWaUrl(url);
    // Open WhatsApp right away (must happen in the click handler so it is not blocked as a pop-up)
    window.open(url, "_blank", "noopener,noreferrer");

    setStatus("sending");
    try {
      await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      /* WhatsApp already carries the enquiry; email is a backup */
    }
    setStatus("done");
  }

  if (status === "done") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="rounded-3xl bg-cream p-8 text-center ring-1 ring-gold/40 sm:p-12"
        role="status"
      >
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 320, damping: 14, delay: 0.15 }}
          className="relative mx-auto w-fit"
        >
          <motion.span
            className="absolute inset-0 rounded-full bg-leaf/30"
            initial={{ scale: 1, opacity: 0.8 }}
            animate={{ scale: 2.2, opacity: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            aria-hidden
          />
          <CheckCircle2 className="relative h-14 w-14 text-leaf" aria-hidden />
        </motion.div>
        <h3 className="mt-5 text-4xl text-maroon">Thank you, {form.name.split(" ")[0]}!</h3>
        <p className="mx-auto mt-3 max-w-md text-ember-soft">
          Your enquiry is on its way. Please press <strong>Send</strong> in WhatsApp so we receive it instantly. We
          usually reply within a few hours.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#1f9d55] px-6 py-3.5 font-semibold text-white hover:brightness-110"
          >
            <WhatsAppIcon className="h-5 w-5" /> Open WhatsApp again
          </a>
          <a href={site.phoneHref} className="inline-flex items-center rounded-full px-6 py-3.5 font-semibold text-maroon ring-1 ring-maroon/40 hover:bg-maroon hover:text-ivory">
            Call {site.phone}
          </a>
        </div>
        <button
          type="button"
          onClick={() => {
            setForm(empty);
            setStatus("idle");
          }}
          className="mt-6 text-sm text-ember-soft underline-offset-4 hover:underline"
        >
          Send another enquiry
        </button>
      </motion.div>
    );
  }

  const field =
    "mt-2 w-full rounded-xl border bg-cream px-4 py-3.5 text-ember outline-none transition placeholder:text-ember-soft/60 focus:border-maroon focus:ring-2 focus:ring-maroon/15";
  const cls = (k: string) => `${field} ${errors[k] ? "border-red-700" : "border-gold/50"}`;
  const err = (k: string) =>
    (
    <AnimatePresence>
      {errors[k] ? (
        <motion.p
          id={`e-${k}`}
          initial={{ opacity: 0, height: 0, y: -4 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0 }}
          className="mt-1.5 text-sm text-red-800"
        >
          {errors[k]}
        </motion.p>
      ) : null}
    </AnimatePresence>
  );
  const aria = (k: string) => ({ "aria-invalid": !!errors[k], "aria-describedby": errors[k] ? `e-${k}` : undefined });

  return (
    <form ref={scope} onSubmit={onSubmit} noValidate className="relative rounded-3xl bg-ivory p-6 shadow-[0_30px_80px_-40px_rgba(12,11,10,.5)] ring-1 ring-gold/40 sm:p-10">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-sm font-semibold text-maroon">
          Your name *
          <input id="f-name" className={cls("name")} value={form.name} onChange={set("name")} autoComplete="name" {...aria("name")} />
          {err("name")}
        </label>
        <label className="block text-sm font-semibold text-maroon">
          Phone / WhatsApp *
          <input
            id="f-phone"
            type="tel"
            inputMode="tel"
            className={cls("phone")}
            value={form.phone}
            onChange={set("phone")}
            autoComplete="tel"
            placeholder="+91"
            {...aria("phone")}
          />
          {err("phone")}
        </label>
        <label className="block text-sm font-semibold text-maroon">
          Email <span className="font-normal text-ember-soft">(optional)</span>
          <input id="f-email" type="email" className={cls("email")} value={form.email} onChange={set("email")} autoComplete="email" {...aria("email")} />
          {err("email")}
        </label>
        <label className="block text-sm font-semibold text-maroon">
          Type of event *
          <select id="f-eventType" className={cls("eventType")} value={form.eventType} onChange={set("eventType")} {...aria("eventType")}>
            <option value="">Choose one…</option>
            {eventTypes.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
          {err("eventType")}
        </label>
        <label className="block text-sm font-semibold text-maroon">
          Event date
          <input id="f-eventDate" type="date" className={cls("eventDate")} value={form.eventDate} onChange={set("eventDate")} />
        </label>
        <label className="block text-sm font-semibold text-maroon">
          Number of guests *
          <input
            id="f-guests"
            type="number"
            min={1}
            inputMode="numeric"
            className={cls("guests")}
            value={form.guests}
            onChange={set("guests")}
            placeholder="e.g. 250"
            {...aria("guests")}
          />
          {err("guests")}
        </label>
        <label className="block text-sm font-semibold text-maroon">
          Food preference
          <select id="f-food" className={cls("food")} value={form.food} onChange={set("food")}>
            <option>Pure vegetarian</option>
            <option>Non-vegetarian</option>
            <option>Veg & non-veg</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-maroon">
          Service style
          <select id="f-service" className={cls("service")} value={form.service} onChange={set("service")}>
            <option>Banana-leaf service</option>
            <option>Buffet</option>
            <option>Delivery only</option>
            <option>Not sure yet</option>
          </select>
        </label>
        <label className="block text-sm font-semibold text-maroon sm:col-span-2">
          Event location / area *
          <input
            id="f-location"
            className={cls("location")}
            value={form.location}
            onChange={set("location")}
            placeholder="e.g. Marriage hall in Tambaram"
            {...aria("location")}
          />
          {err("location")}
        </label>

        {selection.items.length ? (
          <div className="rounded-2xl bg-maroon/[.04] p-4 ring-1 ring-maroon/15 sm:col-span-2">
            <p className="flex items-center gap-2 text-sm font-semibold text-maroon">
              <ClipboardList className="h-4 w-4 text-gold-deep" aria-hidden /> Dishes from your menu shortlist
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {selection.items.map((d) => (
                <li key={d.id} className="inline-flex items-center gap-1 rounded-full bg-ivory py-1 pl-3 pr-1 text-xs text-maroon ring-1 ring-gold/50">
                  {d.name}
                  <button type="button" onClick={() => selection.remove(d.id)} className="rounded-full p-1 hover:bg-maroon/10" aria-label={`Remove ${d.name}`}>
                    <X className="h-3 w-3" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="text-sm text-ember-soft sm:col-span-2">
            Tip: build a shortlist of dishes on our{" "}
            <Link href="/menu" className="font-semibold text-burgundy underline-offset-4 hover:underline">
              menu page
            </Link>{" "}
            and it will be attached here.
          </p>
        )}

        <label className="block text-sm font-semibold text-maroon sm:col-span-2">
          Anything else?
          <textarea
            id="f-message"
            rows={4}
            className={cls("message")}
            value={form.message}
            onChange={set("message")}
            placeholder="Favourite dishes, timings, dietary needs, budget…"
          />
          {err("message")}
        </label>

        {/* Honeypot */}
        <div aria-hidden className="absolute left-[-9999px]">
          <label>
            Company
            <input tabIndex={-1} autoComplete="off" value={form.company} onChange={set("company")} />
          </label>
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full bg-maroon py-4 font-semibold text-ivory transition hover:bg-burgundy noir:bg-gold noir:text-maroon-950 noir:hover:bg-gold-light disabled:opacity-70"
      >
        {status === "sending" ? <Loader2 className="h-5 w-5 animate-spin" aria-hidden /> : <Send className="h-4 w-4" aria-hidden />}
        Send Enquiry
      </button>
      <p className="mt-3 text-center text-xs text-ember-soft">
        Your enquiry opens in WhatsApp and is also emailed to us. We never share your details.
      </p>
    </form>
  );
}
