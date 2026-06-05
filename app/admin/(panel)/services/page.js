"use client";

import CollectionEditor from "../CollectionEditor";

export default function ServicesAdmin() {
  return (
    <CollectionEditor
      collection="services"
      title="Services & Pricing"
      subtitle="Manage the service cards and prices on the Services page."
      fields={[
        { key: "title", label: "Title" },
        { key: "price", label: "Price (e.g. From $300)" },
        { key: "short", label: "Short description", type: "textarea" },
        { key: "slug", label: "Link (e.g. /services/deep-cleaning)" },
        { key: "img", label: "Card image", type: "image", folder: "services" },
        { key: "heroImg", label: "Landing-page hero image", type: "image", folder: "services" },
        { key: "heroImgAlt", label: "Landing-page hero — alt text" },
      ]}
    />
  );
}
