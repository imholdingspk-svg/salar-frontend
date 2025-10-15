"use client";

import { useState } from "react";

export default function LeadForm({ interestId }: { interestId?: number }) {
  const [loading, setLoading] = useState(false);
  const [ok, setOk] = useState<boolean | null>(null);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: fd.get("name"),
      phone: fd.get("phone"),
      email: fd.get("email"),
      interestId,
      source: "website",
      middleName: fd.get("middleName"), // honeypot field
    };
    const res = await fetch("/api/lead", { method: "POST", body: JSON.stringify(payload) });
    setOk(res.ok);
    setLoading(false);
    if (res.ok) (e.currentTarget as any).reset();
  }
  return (
    <form onSubmit={submit} className="grid gap-3">
      <input name="middleName" className="hidden" tabIndex={-1} autoComplete="off" />
      <input name="name" placeholder="Full name" className="border rounded-xl px-3 py-2" required />
      <input name="phone" placeholder="Phone / WhatsApp" className="border rounded-xl px-3 py-2" required />
      <input name="email" placeholder="Email (optional)" className="border rounded-xl px-3 py-2" />
      <button disabled={loading} className="rounded-2xl px-4 py-2 bg-black text-white">
        {loading ? "Sending..." : "Request a Call"}
      </button>
      {ok === true && <p className="text-green-600 text-sm">Thanks! We’ll contact you shortly.</p>}
      {ok === false && <p className="text-red-600 text-sm">Couldn’t send. Please try again.</p>}
    </form>
  );
}
