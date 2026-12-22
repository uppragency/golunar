// Datele de contact pentru programări (publice: apar pe site și în emailuri). Se pot schimba din variabile de mediu.
export const MEET_URL = process.env.BOOKING_MEET_URL || "https://meet.google.com/jwj-wbfz-fxb";
export const PHONE = process.env.BOOKING_PHONE || "0750 271 347";
export const WHATSAPP = process.env.BOOKING_WHATSAPP || "0790 682 363";
const intl = (n: string) => { const d = n.replace(/\D/g, ""); return d.startsWith("40") ? d : d.startsWith("0") ? `4${d}` : d; };
export const telUrl = () => `tel:+${intl(PHONE)}`;
export const waUrl = (text = "Bună! Vreau să începem campaniile Google Ads.") => `https://wa.me/${intl(WHATSAPP)}?text=${encodeURIComponent(text)}`;
