"use client";
import { useState } from "react";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "./Icons";

export default function EnquiryForm({ item = "", onSent }: { item?: string; onSent?: () => void }) {
  const [f, setF] = useState({ name: "", phone: "", item, details: "" });
  const [sent, setSent] = useState(false);
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setF({ ...f, [k]: e.target.value });
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    const text = [`Hello ${site.contact.name},`, `Name: ${f.name}`, `Phone: ${f.phone}`, f.item && `${site.list.title}: ${f.item}`, `Details: ${f.details}`].filter(Boolean).join("\n");
    window.open(`https://wa.me/91${site.contact.whatsapp}?text=${encodeURIComponent(text)}`, "_blank");
    setSent(true);
    onSent?.();
  };
  const input = "mt-1 w-full text-base border-2 border-[#0b1220] bg-white px-3 py-2.5 transition focus:border-accent focus:ring-2 focus:ring-accent";
  return (
    <form onSubmit={send} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-semibold">Your name<input required className={input} value={f.name} onChange={set("name")} /></label>
        <label className="block text-sm font-semibold">Phone number<input required type="tel" className={input} value={f.phone} onChange={set("phone")} /></label>
      </div>
      <label className="block text-sm font-semibold">{site.list.title} you need
        <select className={input} value={f.item} onChange={set("item")}>
          <option value="">Select one</option>
          {site.list.items.map((i) => <option key={i.title}>{i.title}</option>)}
          <option>Other</option>
        </select>
      </label>
      <label className="block text-sm font-semibold">Quantity and details<textarea required rows={3} className={input} value={f.details} onChange={set("details")} /></label>
      <button className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3.5 font-black uppercase tracking-wide text-[#0b1220] shadow-md transition hover:brightness-95 active:scale-[.98]">
        <WhatsAppIcon className="h-5 w-5" /> Send enquiry on WhatsApp
      </button>
      {sent && <p className="text-center text-sm text-slate-600">WhatsApp opened with your message. Press send there to reach us.</p>}
    </form>
  );
}
