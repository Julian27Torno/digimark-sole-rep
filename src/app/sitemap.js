

export default function sitemap() {
  const baseUrl = "https://digimark-sole-rep.vercel.app/"; 

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
