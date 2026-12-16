/** Shared enquiry shape + validation, used by the form and the API route. */
export type Enquiry = {
  name: string;
  phone: string;
  email?: string;
  eventType: string;
  eventDate?: string;
  guests: string;
  food: string;
  service: string;
  location: string;
  message?: string;
  dishes?: string[];
  /** honeypot — must stay empty */
  company?: string;
};

export function validateEnquiry(e: Partial<Enquiry>): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!e.name || e.name.trim().length < 2) errors.name = "Please tell us your name.";
  const digits = (e.phone ?? "").replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 13) errors.phone = "Please enter a valid phone number.";
  if (e.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email)) errors.email = "Please check your email address.";
  if (!e.eventType) errors.eventType = "Please choose the type of event.";
  if (!e.guests || Number(e.guests) < 1) errors.guests = "Roughly how many guests?";
  if (!e.location || e.location.trim().length < 2) errors.location = "Where is the event?";
  if ((e.message ?? "").length > 2000) errors.message = "Message is too long.";
  return errors;
}

export function enquiryToText(e: Enquiry) {
  const lines = [
    `Name: ${e.name}`,
    `Phone: ${e.phone}`,
    e.email ? `Email: ${e.email}` : null,
    `Event: ${e.eventType}`,
    e.eventDate ? `Date: ${formatDate(e.eventDate)}` : null,
    `Guests: ${e.guests}`,
    `Food: ${e.food}`,
    `Service: ${e.service}`,
    `Location: ${e.location}`,
    e.dishes?.length ? `\nDishes I'm interested in:\n${e.dishes.map((d) => `• ${d}`).join("\n")}` : null,
    e.message ? `\nMessage: ${e.message}` : null,
  ];
  return lines.filter(Boolean).join("\n");
}

export function formatDate(iso: string) {
  const d = new Date(iso + "T00:00:00");
  return Number.isNaN(d.getTime())
    ? iso
    : d.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
}
