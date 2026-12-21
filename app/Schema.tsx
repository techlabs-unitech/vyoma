import { SITE_URL, SOCIAL } from "./data";
import { CONTACT } from "./enquiry-options";

// Renders schema.org JSON-LD; "<" is escaped so data can never close the script tag.
export function Schema({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />;
}

export const organization = {
  "@type": "EducationalOrganization",
  "@id": `${SITE_URL}/#organization`,
  name: "Vyoma Eduventures LLP",
  alternateName: "Vyoma",
  slogan: "Learning Beyond Boundaries",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.jpeg`,
  email: CONTACT.email,
  telephone: CONTACT.phoneTel,
  founder: { "@type": "Person", name: "Rajlaxmi Khangoudar" },
  sameAs: SOCIAL.map(([, h]) => h),
};

// Breadcrumb trail after Home, e.g. [["Learning Connect", "/learning-connect"], ["School", "/learning-connect/school"]].
export function Breadcrumbs({ trail }: { trail: [string, string][] }) {
  const items = [["Home", "/"], ...trail].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE_URL + path }));
  return <Schema data={{ "@type": "BreadcrumbList", itemListElement: items }} />;
}
