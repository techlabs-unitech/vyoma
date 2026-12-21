import Image from "next/image";
import { Block, PageHero, Note, Cta } from "../components";
import { Breadcrumbs } from "../Schema";
export const metadata = { title: "Our Mentors & Advisors | Guiding Vyoma Eduventures LLP", description: "Meet the experienced mentors and advisors guiding Vyoma on its journey of Learning Beyond Boundaries for every learner.", alternates: { canonical: "/mentors-advisors", languages: { "en-IN": "/mentors-advisors", "x-default": "/mentors-advisors" } } };
export default function Mentors() {
  return (
    <main>
      <Breadcrumbs trail={[["Our Mentors & Advisors", "/mentors-advisors"]]} />
      <PageHero title="Our Mentors & Advisors" lead="Experts who share Vyoma's educational purpose." />
      <section id="radha-padmanabhan" className="section"><div className="wrap mentor-grid">
        <Image className="mentor-photo" src="/mentor-radha-padmanabhan.jpg" alt="Smt. Dr. Radha Padmanabhan, Mentor – VYOMA" width={1280} height={853} priority />
        <div className="prose">
          <h2>Smt. Dr. Radha Padmanabhan</h2>
          <p className="sub">Mentor – VYOMA</p>
          <p className="body">Smt. Dr. Radha Padmanabhan is a distinguished academician and education leader, with an illustrious career in higher education and academic leadership. An IIT alumna and a former Vice-Chancellor, she brings with her a wealth of knowledge, experience and insight into the evolving landscape of education.</p>
          <p className="body">Her extensive experience in academic leadership and institution building adds immense value to VYOMA’s vision of creating meaningful learning opportunities and impactful educational initiatives.</p>
          <p className="body">As a Mentor to VYOMA, Smt. Dr. Radha Padmanabhan will guide and inspire the organisation in its journey towards academic excellence, innovation and future-ready education.</p>
          <p className="body">Her mentorship will be a valuable strength as VYOMA continues its journey of Learning Beyond Boundaries.</p>
        </div>
      </div></section>
      
      <section id="venkatesh-raikar" className="section">
  <div className="wrap mentor-grid mentor-grid-reverse">

    {/* Reserved space for Prof. Venkatesh Raikar's photograph */}
    <Image
  className="mentor-photo"
  src="/mentor-venkatesh-raikar.png"
  alt="Prof. Venkatesh A. Raikar"
  width={1190}
  height={1322}
  style={{ objectPosition: "50% 0%" }}
/>

    <div className="prose">
            <h2>Prof. Venkatesh A. Raikar</h2>

            <p className="sub">
              Member – Advisory Board &amp; Senior Academic Advisor
            </p>

            <p className="body">
              <strong>Vyoma Eduventures</strong>
            </p>

            <p className="body">
              Prof. Venkatesh A. Raikar is an accomplished academician and
              higher education leader with nearly four decades of experience
              in the education sector. Over the course of his distinguished
              career, he has held several senior academic and institutional
              leadership positions across reputed higher education
              institutions in India.
            </p>

            <p className="body">
              His professional journey reflects a longstanding association
              with academic leadership, institutional administration and
              the advancement of higher education.
            </p>

            <h3>Distinguished Leadership Positions</h3>

            <ul className="body">
              <li>
                Senior Professor and Advisor – MVJ College of Engineering,
                Bengaluru.
              </li>
              <li>
                Vice-Chancellor – Sanjay Ghodawat University, Kolhapur,
                Maharashtra.
              </li>
              <li>
                Director – Sanjay Ghodawat Group of Institutions,
                Kolhapur, Maharashtra.
              </li>
              <li>
                Principal – Government Engineering College, Karwar,
                Karnataka.
              </li>
              <li>
                Principal – KIT’s College of Engineering, Kolhapur,
                Maharashtra.
              </li>
              <li>
                Director, Internal Quality Assurance Cell (IQAC) –
                KLE Technological University, Hubballi, Karnataka.
              </li>
              <li>
                Professor – KLE Technological University, Hubballi,
                Karnataka.
              </li>
              <li>
                Professor, Assistant Professor and Lecturer –
                B.V.B. College of Engineering and Technology,
                Hubballi, Karnataka.
              </li>
            </ul>

            <h3>Educational Qualifications</h3>

            <ul className="body">
              <li>
                Ph.D. in Mechanical Engineering – Kuvempu University, 2003.
              </li>
              <li>
                M.Tech. in Design and Production Engineering –
                Kakatiya University, 1989.
              </li>
              <li>
                B.E. in Industrial and Production Engineering –
                University of Mysore, 1986.
              </li>
            </ul>

            <h3>Awards &amp; Recognitions</h3>

            <p className="body">
              His contributions to education and institutional leadership
              have been recognised through several honours, including:
            </p>

            <ul className="body">
              <li>
                Most Promising Influential Educational Leader of the Year –
                2019, Silicon India.
              </li>
              <li>
                100 Best Directors of the Nation – 2016,
                World Education Congress.
              </li>
              <li>
                Outstanding Professor Award – 2022,
                IEOM India Awards, NIT Warangal.
              </li>
              <li>
                Best Principal Award – 2016, Global Leaders Foundation.
              </li>
              <li>
                Exceptional Performance Award in Technical Communication –
                2015, IIT Bombay, under the National Mission on Education
                through ICT.
              </li>
              <li>
                Daivadnya Ratna Award – 2020, Daivadnya Samaj.
              </li>
              <li>
                Best Educational Administrator Award – 2011,
                Growers Club, Karwar.
              </li>
              <li>
                Best Principal Award – 2007,
                Shivaji University, Kolhapur.
              </li>
            </ul>

            <h3>Association with Vyoma Eduventures</h3>

            <p className="body">
              As a Member of the Advisory Board and Senior Academic Advisor,
              Prof. Venkatesh A. Raikar is associated with Vyoma Eduventures,
              bringing the perspective of an experienced higher education
              leader to the organisation.
            </p>

            <p className="body">
              His association strengthens Vyoma’s commitment to academic
              credibility, institutional relationships and the creation of
              meaningful educational opportunities.
            </p>

            <p className="body">
              <strong>Vyoma Eduventures</strong>
            </p>

            <p className="body">
              Learning Beyond Boundaries.
            </p>
          </div>
        </div>
      </section>

      <Block alt>
        <div className="grid">{["Academic Leadership", "Subject & Learning Experts", "Industry & HR Professionals", "Strategic Advisors"].map(t => (
          <article key={t} className="card"><h3>{t}</h3><p>Profiles will appear here once each expert has given consent and details are verified.</p></article>
        ))}</div>
        <Note>Mentors and advisors are not necessarily employees or board members. The formal LLP partners are listed on the About Us page, separate from mentors, advisors and guest contributors.</Note>
      </Block>
      <Cta title="Interested in contributing?" text="Subject experts, mentors, trainers and advisors are welcome to get in touch." label="Contact Us" />
    </main>
  );
}
