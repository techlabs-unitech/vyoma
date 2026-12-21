import type { MetadataRoute } from "next";
import { SITE_URL } from "./data";
import { categories, courses } from "./courses";

const pages = ["", "/about", "/services", "/learning-connect", "/partnerships", "/talent-connect", "/mentors-advisors", "/contact", "/academic-partnership-enquiry", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...pages,
    ...categories.map(c => `/learning-connect/${c.slug}`),
    ...courses.map(c => `/learning-connect/${c.category}/${c.slug}`),
  ].map(path => ({ url: SITE_URL + path }));
}
