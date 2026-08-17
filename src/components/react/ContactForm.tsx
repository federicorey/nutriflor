import { useState, type FormEvent } from "react";
import confetti from "canvas-confetti";
import { Send, User, Mail, ListChecks, MessageSquare } from "lucide-react";
import { contact, consultTypes, formCopy } from "../../data/content";

function buildWhatsAppUrl(values: {
  name: string;
  email: string;
  consultType: string;
  message: string;
}) {
  let text =
    `Hola, soy ${values.name} y quería conocer más información sobre ` +
    `una consulta de tipo ${values.consultType}. Mi mail es: ${values.email}.`;

  const extra = values.message.trim();
  if (extra) {
    text += ` Además quería comentarte: ${extra}.`;
  }

  return `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
}

export default function ContactForm() {
  const [waUrl, setWaUrl] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const url = buildWhatsAppUrl({
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      consultType: String(data.get("consultType") ?? ""),
      message: String(data.get("message") ?? ""),
    });

    setWaUrl(url);

    confetti({
      particleCount: 90,
      spread: 72,
      origin: { y: 0.7 },
      colors: ["#254A3A", "#3D6B53", "#C5D9C5", "#F2B89B", "#F5F1E8"],
    });

    window.open(url, "_blank", "noopener,noreferrer");
  }

  if (waUrl) {
    return (
      <div
        className="rounded-panel border border-sand-200 bg-sand-50 p-8 text-center"
        role="status"
      >
        <p className="font-serif text-2xl text-forest-950">{formCopy.successTitle}</p>
        <p className="mt-3 text-forest-800">{formCopy.successText}</p>
        <a className="btn-primary mt-6" href={waUrl} target="_blank" rel="noopener noreferrer">
          {formCopy.successLink}
        </a>
      </div>
    );
  }

  const fieldClass =
    "mt-2 w-full rounded-2xl border border-sand-200 bg-white px-4 py-3 text-forest-950 placeholder:text-forest-700/50";

  function applySpanishMessage(field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) {
    if (field.validity.valueMissing) {
      field.setCustomValidity(formCopy.required);
      return;
    }
    if (field.validity.typeMismatch) {
      field.setCustomValidity(formCopy.emailInvalid);
      return;
    }
    field.setCustomValidity("");
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit}>
      <label className="block text-sm font-semibold text-forest-900">
        <span className="inline-flex items-center gap-2">
          <User aria-hidden="true" className="h-4 w-4 text-forest-700" />
          {formCopy.fullName}
        </span>
        <input
          className={fieldClass}
          type="text"
          name="name"
          autoComplete="name"
          required
          onInvalid={(event) => applySpanishMessage(event.currentTarget)}
          onInput={(event) => event.currentTarget.setCustomValidity("")}
        />
      </label>

      <label className="block text-sm font-semibold text-forest-900">
        <span className="inline-flex items-center gap-2">
          <Mail aria-hidden="true" className="h-4 w-4 text-forest-700" />
          {formCopy.email}
        </span>
        <input
          className={fieldClass}
          type="email"
          name="email"
          autoComplete="email"
          required
          onInvalid={(event) => applySpanishMessage(event.currentTarget)}
          onInput={(event) => event.currentTarget.setCustomValidity("")}
        />
      </label>

      <label className="block text-sm font-semibold text-forest-900">
        <span className="inline-flex items-center gap-2">
          <ListChecks aria-hidden="true" className="h-4 w-4 text-forest-700" />
          {formCopy.consultType}
        </span>
        <select
          className={fieldClass}
          name="consultType"
          required
          defaultValue=""
          onInvalid={(event) => applySpanishMessage(event.currentTarget)}
          onChange={(event) => event.currentTarget.setCustomValidity("")}
        >
          <option value="" disabled>
            {formCopy.consultTypePlaceholder}
          </option>
          {consultTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </label>

      <label className="block text-sm font-semibold text-forest-900">
        <span className="inline-flex items-center gap-2">
          <MessageSquare aria-hidden="true" className="h-4 w-4 text-forest-700" />
          {formCopy.message}
        </span>
        <textarea
          className={`${fieldClass} min-h-32 resize-y`}
          name="message"
          rows={5}
        />
      </label>

      <button className="btn-primary gap-2" type="submit">
        {formCopy.submit}
        <Send aria-hidden="true" className="h-4 w-4" />
      </button>
    </form>
  );
}
