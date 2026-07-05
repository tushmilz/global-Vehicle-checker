// app/sitemap.ts
import { MetadataRoute } from "next";
import { pseoDatabase } from "@/config/catalogData";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const rootDomain = process.env.NEXT_PUBLIC_SITE_URL || "https://yourdomain.com";
  
  // Base entry point sitemap mapping
  const staticMaps = [
    { url: `${rootDomain}/`, lastModified: new Date(), changeFrequency: "daily" as const, priority: 1.0 }
  ];

  // Dynamic iteration compiling every cross-combination of WMI and popular model options
  const programmaticMaps: MetadataRoute.Sitemap = [];

  Object.keys(pseoDatabase.wmi).forEach((wmiPrefix) => {
    const wmiObj = pseoDatabase.wmi[wmiPrefix];
    
    pseoDatabase.popularModels.forEach((modelObj) => {
      const generatedSlug = `${wmiPrefix}-${wmiObj.make.toLowerCase().replace(/\s+/g, "")}-${modelObj.model.toLowerCase().replace(/\s+/g, "-")}-${wmiObj.country.toLowerCase().replace(/\s+/g, "-")}`;
      
      programmaticMaps.push({
        url: `${rootDomain}/decode/${generatedSlug}`,
        lastModified: new Date(),
        changeFrequency: "weekly" as const,
        priority: 0.8
      });
    });
  });

  return [...staticMaps, ...programmaticMaps];
}
