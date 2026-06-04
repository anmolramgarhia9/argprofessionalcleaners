import { SITE } from "./lib/seo";

export default function sitemap() {
  const base = SITE.url;
  const now = new Date();
  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/services/end-of-lease-bond-cleaning", priority: 0.95, changeFrequency: "monthly" },
    { path: "/services/builders-cleaning", priority: 0.85, changeFrequency: "monthly" },
    { path: "/services/commercial-cleaning", priority: 0.85, changeFrequency: "monthly" },
    { path: "/services/deep-cleaning", priority: 0.85, changeFrequency: "monthly" },
    { path: "/gallery", priority: 0.7, changeFrequency: "monthly" },
    { path: "/about", priority: 0.6, changeFrequency: "yearly" },
    { path: "/faq", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" },
    { path: "/book", priority: 0.95, changeFrequency: "monthly" },
    { path: "/privacy", priority: 0.2, changeFrequency: "yearly" },
    { path: "/terms", priority: 0.2, changeFrequency: "yearly" },
  ];
  return routes.map((r) => ({
    url: `${base}${r.path}`,
    lastModified: now,
    changeFrequency: r.changeFrequency,
    priority: r.priority,
  }));
}
