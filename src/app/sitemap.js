// src/app/sitemap.js

export default function sitemap() {
  const baseUrl = "https://your-domain.com"; // change to your real domain

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
