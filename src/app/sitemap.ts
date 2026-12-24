import type {MetadataRoute} from "next";
import {siteConfig} from "@/config/site";
import {blogPosts} from "@/content/blog";
import {services} from "@/content/services";
import {specialties} from "@/content/specialties";
import {stateLocations} from "@/content/locations";
const audiences=["physicians","hospitals","small-practices","behavioral-health","physician-practices","specialty-clinics","medical-billing-companies","outsource-medical-billing","dental-practices","mental-health"];
export default function sitemap():MetadataRoute.Sitemap{
 const base=siteConfig.seo.url;
 const fixed=["","about","services","specialties","who-we-serve","locations","blog","contact","sitemap","privacy-policy","terms"];
 return [
  ...fixed.map(p=>({url:p?`${base}/${p}`:`${base}/`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:p===""?1:.7})),
  ...services.map(s=>({url:`${base}/services/${s.slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.65})),
  ...audiences.map(slug=>({url:`${base}/who-we-serve/${slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.5})),
  ...specialties.map(s=>({url:`${base}/specialties/${s.slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.5})),
  ...stateLocations.map(s=>({url:`${base}/locations/${s.slug}`,lastModified:new Date(),changeFrequency:"monthly" as const,priority:.45})),
  ...blogPosts.map(p=>({url:`${base}/blog/${p.slug}`,lastModified:new Date(p.date),changeFrequency:"yearly" as const,priority:.5}))
 ];
}
