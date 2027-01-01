import type { MetadataRoute } from "next";

const baseUrl = "https://www.instafetch.app";

export default function sitemap(): MetadataRoute.Sitemap {
  // Do not stamp every URL with the current time on every sitemap request.
  // lastModified should only be included when the underlying page actually changes.
  return [
    { url: `${baseUrl}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/instagram-downloader`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${baseUrl}/instagram-video-downloader`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/instagram-reels-downloader`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/instagram-photo-downloader`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/blog/how-instafetch-works`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/blog/how-to-download-instagram-reels`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/blog/instagram-download-tips`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/blog/instagram-downloader-on-iphone`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/blog/why-instagram-download-fails`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${baseUrl}/contact`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/terms`, changeFrequency: "yearly", priority: 0.3 },
  ];
}
