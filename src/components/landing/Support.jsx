import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import AquariumScene from "./AquariumScene";

const REDIS_URL = "https://musical-zebra-80134.upstash.io";
const EMPTY = { name: "", email: "", message: "" };

async function sendMessage(form) {
  // The client is only needed on submit, so it stays out of the initial bundle.
  const { Redis } = await import("@upstash/redis");
  const redis = new Redis({ url: REDIS_URL, token: import.meta.env.VITE_REDIS_TOKEN });
  await redis.set(
    `support:${Date.now()}`,
    JSON.stringify({ ...form, status: "On hold", submitted_at: new Date().toISOString() })
  );
}

function Field({ label, name, multiline = false, ...props }) {
  const Control = multiline ? "textarea" : "input";
  return (
    <div>
      <label htmlFor={`support-${name}`} className="mb-2 block text-sm font-medium text-slate-800 dark:text-slate-200">
        {label}
      </label>
      <Control id={`support-${name}`} name={name} required className="field" {...props} />
    </div>
  );
}

export default function Support() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState("idle"); // "idle" | "sending" | "sent" | "error"
  const doneRef = useRef(null);
  const sending = status === "sending";

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (sending) return;
    setStatus("sending");
    try {
      await sendMessage(form);
      setStatus("sent");
    } catch (err) {
      console.error("Contact form error:", err);
      setStatus("error");
    }
  };

  return (
    <section id="support" className="relative isolate pb-60 pt-24 sm:pb-64 sm:pt-32" aria-labelledby="support-title">
      <AquariumScene />

      <div className="mx-auto max-w-2xl px-5 sm:px-8">
        <div className="reveal calm-water text-center">
          <p className="eyebrow">Support</p>
          <h2 id="support-title" className="section-title">Get in touch.</h2>
          <p className="mt-4 text-balance text-lg leading-relaxed text-slate-600 dark:text-slate-400">
            Have questions about our apps? Send a message, or email{" "}
            <a href="mailto:support@zynclo.com" className="text-link">support@zynclo.com</a>.
          </p>
        </div>

        <div className="reveal mt-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-indigo-950/5 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30 sm:p-9">
          {status === "sent" ? (
            <div className="flex flex-col items-center py-10 text-center">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
                <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
              </span>
              <h3 ref={doneRef} tabIndex={-1} className="mt-5 text-2xl font-bold text-slate-900 outline-none dark:text-slate-50">Message sent</h3>
              <p className="mt-2 text-slate-600 dark:text-slate-400">
                We&apos;ll reply to <span className="break-all font-medium text-slate-900 dark:text-slate-100">{form.email}</span> shortly.
              </p>
              <button type="button" className="button button-secondary mt-7" onClick={() => { setForm(EMPTY); setStatus("idle"); }}>
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" aria-labelledby="support-title">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" name="name" type="text" autoComplete="name" enterKeyHint="next" value={form.name} onChange={handleChange} />
                <Field label="Email" name="email" type="email" autoComplete="email" autoCapitalize="none" spellCheck={false} enterKeyHint="next" placeholder="you@example.com" value={form.email} onChange={handleChange} />
              </div>
              <Field label="How can we help?" name="message" multiline rows={5} value={form.message} onChange={handleChange} />
              <button type="submit" disabled={sending} className="button button-primary w-full">
                {sending ? "Sending…" : "Send message"}
                {!sending && <Send className="h-4 w-4" aria-hidden="true" />}
              </button>
              <div role="alert" className="!mt-0">
                {status === "error" && (
                  <p className="mt-5 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700 dark:bg-red-500/10 dark:text-red-300">
                    Your message wasn&apos;t sent, but it&apos;s still here. Try again, or email support@zynclo.com.
                  </p>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
