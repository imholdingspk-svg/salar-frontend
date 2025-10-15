"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect } from "react";

const fields = [
  { key: "city", label: "City", placeholder: "Bahawalpur" },
  { key: "purpose", label: "Purpose", placeholder: "sale | rent" },
  { key: "type", label: "Type", placeholder: "house | plot | flat" },
  { key: "min", label: "Min Price", placeholder: "1000000" },
  { key: "max", label: "Max Price", placeholder: "50000000" },
];

export default function Filters() {
  const router = useRouter();
  const sp = useSearchParams();
  const [q, setQ] = useState<Record<string, string>>({});

  useEffect(() => {
    const obj: Record<string,string> = {};
    fields.forEach(f => { const v = sp.get(f.key); if (v) obj[f.key] = v; });
    setQ(obj);
  }, [sp]);

  function apply() {
    const u = new URLSearchParams();
    Object.entries(q).forEach(([k,v]) => v && u.set(k, v));
    router.push(/properties?);
  }

  function reset() {
    router.push("/properties");
  }

  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6 items-end">
      {fields.map(f => (
        <div key={f.key} className="flex flex-col gap-1">
          <label className="text-sm opacity-70">{f.label}</label>
          <input
            className="border rounded-xl px-3 py-2"
            placeholder={f.placeholder}
            value={q[f.key] ?? ""}
            onChange={e => setQ(s => ({ ...s, [f.key]: e.target.value }))}
          />
        </div>
      ))}
      <div className="flex gap-2">
        <button onClick={apply} className="rounded-2xl px-4 py-2 bg-black text-white">Apply</button>
        <button onClick={reset} className="rounded-2xl px-4 py-2 border">Reset</button>
      </div>
    </div>
  );
}
