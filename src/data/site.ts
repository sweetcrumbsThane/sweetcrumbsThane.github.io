export const site = {
  name: "SweetCrumbs",
  tagline: "Every Creation Tells a Story.",
  eyebrow: "Handcrafted cakes · Made with love",
  description:
    "Thoughtfully handcrafted cakes for birthdays, weddings and life's sweetest celebrations.",
  // Replace these placeholders before publishing.
  whatsappNumber: "919819042596", // digits only, include country code
  phoneNumber: "+91 98190 42596",
  instagramHandle: "@yourinstagram",
  instagramUrl: "https://www.instagram.com/",
  location: "Thane (W), Maharashtra",
  serviceArea: "Based in Thane (W), Maharashtra.",
  story:
    "SweetCrumbs is a home-based cake studio built around a love for thoughtful details, beautiful flavours and meaningful celebrations. Every cake is prepared with personal care and made to make your moments a little sweeter.",
  hours: "Orders by prior enquiry",
  announcement: "Handcrafted with love for your sweetest celebrations"
};

export function whatsappLink(message: string) {
  const number = site.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function phoneLink() {
  return `tel:${site.phoneNumber.replace(/[^\d+]/g, "")}`;
}
