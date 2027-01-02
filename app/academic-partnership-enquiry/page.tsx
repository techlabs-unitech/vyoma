import { PageHero, Block } from "../components";
import AcademicEnquiryForm from "../AcademicEnquiryForm";
import { Breadcrumbs } from "../Schema";
export const metadata = { title: "Academic Partnership Enquiry | Colleges & Schools | Vyoma", description: "Schools, colleges and universities: share your collaboration needs with Vyoma and our team will connect with you shortly.", alternates: { canonical: "/academic-partnership-enquiry", languages: { "en-IN": "/academic-partnership-enquiry", "x-default": "/academic-partnership-enquiry" } } };
export default function AcademicPartnershipEnquiry() {
  return (
    <main>
      <Breadcrumbs trail={[["Academic Partnership Enquiry", "/academic-partnership-enquiry"]]} />
      <PageHero title="Academic Partnership Enquiry" long lead="Interested in collaborating with Vyoma? Share your details and tell us about your institution and partnership requirements. Our team will connect with you to explore suitable opportunities." />
      <Block narrow>
        <AcademicEnquiryForm />
      </Block>
    </main>
  );
}
