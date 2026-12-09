import { useMemo, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { site, whatsappLink } from "../data/site";

const options = {
  occasion: ["Birthday", "Wedding", "Anniversary", "Engagement", "Baby shower", "Other celebration"],
  flavour: ["Chocolate", "Vanilla", "Red velvet", "Butterscotch", "Fruit", "Not decided yet"],
  size: ["Small", "Medium", "Large", "Multi-tier", "Need guidance"],
  style: ["Elegant & minimal", "Floral", "Royal & luxurious", "Character / theme", "Photo cake", "Surprise me"],
  colour: ["Burgundy & gold", "Ivory & gold", "Pastel shades", "Chocolate tones", "Custom colours", "Open to suggestions"]
};

export default function CakeStudio() {
  const [form, setForm] = useState({
    name: "", occasion: "Birthday", date: "", flavour: "Chocolate",
    size: "Medium", style: "Elegant & minimal", colour: "Burgundy & gold", notes: ""
  });
  const update = (key: keyof typeof form, value: string) => setForm((old) => ({ ...old, [key]: value }));
  const message = useMemo(() => [
    `Hello SweetCrumbs! I'd love to enquire about a custom cake.`,
    `Name: ${form.name || "Not provided"}`,
    `Occasion: ${form.occasion}`,
    `Date: ${form.date || "To be discussed"}`,
    `Flavour: ${form.flavour}`,
    `Size: ${form.size}`,
    `Style: ${form.style}`,
    `Colour preference: ${form.colour}`,
    `Additional details: ${form.notes || "None"}`,
    `Please let me know availability and details.`
  ].join("\n"), [form]);
  const select = (label: string, key: keyof typeof form, values: string[]) => (
    <div className="form-field">
      <label htmlFor={key}>{label}</label>
      <select id={key} value={form[key]} onChange={(e) => update(key, e.target.value)}>
        {values.map((value) => <option key={value}>{value}</option>)}
      </select>
    </div>
  );

  return (
    <div className="studio-wrap">
      <form className="studio-form" onSubmit={(e) => e.preventDefault()}>
        <div className="form-field"><label htmlFor="name">Your name</label><input id="name" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="How should we address you?" /></div>
        {select("What's the occasion?", "occasion", options.occasion)}
        <div className="form-field"><label htmlFor="date">Date of celebration</label><input id="date" type="date" value={form.date} onChange={(e) => update("date", e.target.value)} /></div>
        {select("Preferred flavour", "flavour", options.flavour)}
        {select("Cake size / tiers", "size", options.size)}
        {select("Design style", "style", options.style)}
        {select("Colour palette", "colour", options.colour)}
        <div className="form-field"><label htmlFor="notes">Tell us about your idea</label><textarea id="notes" rows={4} value={form.notes} onChange={(e) => update("notes", e.target.value)} placeholder="Share a theme, design reference, message or any other details..." /></div>
        <a className="btn" href={whatsappLink(message)} target="_blank" rel="noreferrer">
          <MessageCircle size={17} /> Send enquiry on WhatsApp <ArrowUpRight size={16} />
        </a>
        <p className="text-xs !text-[#b7a69a]">This creates an enquiry message. Availability, pricing and final details are confirmed personally.</p>
      </form>
      <aside className="studio-summary">
        <span className="eyebrow">Your celebration, your way</span>
        <h3>Enquiry Preview</h3>
        <p className="text-sm text-[#c8b9ae]">Your preferences will be included in the WhatsApp message.</p>
        {[
          ["Name", form.name || "Not provided"], ["Occasion", form.occasion],
          ["Date", form.date || "To be discussed"], ["Flavour", form.flavour],
          ["Size", form.size], ["Style", form.style], ["Colours", form.colour]
        ].map(([label, value]) => <div className="summary-row" key={label}><span>{label}</span><span>{value}</span></div>)}
        <div className="mt-7 ornament">✧ &nbsp; MADE WITH LOVE &nbsp; ✧</div>
      </aside>
    </div>
  );
}