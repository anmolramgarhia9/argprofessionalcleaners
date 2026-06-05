// Whitelisted fields per editable content collection. Guards the generic
// admin collection routes so only known fields are written.
export const COLLECTIONS = {
  gallery: ["src", "caption", "category", "order", "visible"],
  faqs: ["question", "answer", "order", "visible"],
  services: ["slug", "title", "short", "img", "price", "heroImg", "heroImgAlt", "order", "visible"],
};

export function fieldsFor(name) {
  return COLLECTIONS[name] || null;
}
