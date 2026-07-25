import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/testing-route"],
      },
    ],
    sitemap: "https://hammadulhasan.com/sitemap.xml",
  };
}
