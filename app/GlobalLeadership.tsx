import Image from "next/image";

// To add a leader: put the photo in public/leadership/ and add an entry to this list.
const profiles = [
  {
    id: "ss-iyengar",
    role: "Chief Patron – Vyoma Eduventures",
    name: "Dr. S. S. Iyengar",
    title: "Distinguished University Professor | Internationally Acclaimed Computer Scientist | AI Researcher",
    photo: "/leadership/dr-ss-iyengar.jpg",
    position: "65% 50%",
    intro: "Dr. Sundararaja Sitharama (S. S.) Iyengar is an internationally acclaimed computer scientist, distinguished academician, researcher and innovator, renowned for his pioneering contributions to Artificial Intelligence, Computational Science, Digital Forensics and Intelligent Systems.",
    full: <>
      <p>He is a Distinguished University Professor and Ryder Professor at Florida International University (FIU), Miami, USA. His distinguished academic career spans more than five decades of research, innovation and technological advancement.</p>
      <p>With over 650 research publications, 32 books and numerous patents, Dr. Iyengar has made significant contributions to artificial intelligence, cybersecurity, digital forensics and emerging technologies.</p>
      <p>He was recognised as the Founding Father of AI Science in Digital Forensics by the Soft Computing Research Society in 2025. In November 2026, he was inducted into the Florida Inventors Hall of Fame in recognition of his contributions to science, technology and innovation.</p>
      <p>As Chief Patron of Vyoma Eduventures, his distinguished association represents our commitment to research-led education, academic excellence, technological innovation and the development of future-ready professionals.</p>
    </>,
  },
  {
    id: "srinidhi-ga",
    role: "Chief Consultant – Vyoma Eduventures",
    name: "Dr. Srinidhi G A",
    title: "Associate Professor, Data Science | Sri Siddhartha School of Engineering, Tumakuru, Karnataka, India",
    photo: "/leadership/dr-srinidhi-g-a.jpg",
    position: "50% 0%",
    intro: "Securing data. Tracing evidence. Shaping researchers. From hidden messages in images to threats against connected healthcare, Dr. Srinidhi G A works where cybersecurity meets digital forensics. A member of IEEE and ISTE, Dr. Srinidhi guides PhD scholars and helps build the courses and labs behind tomorrow’s defenders.",
    full: <>
      <h4>The foundation</h4>
      <ul className="list">
        <li>Ph.D., Sri Siddhartha Academy of Higher Education (2019), on secured communication models for information exchange</li>
        <li>Specialisation: cyber security, IoT, image processing and quantum cryptography</li>
      </ul>
      <h4>Research that matters</h4>
      <p><strong>Today:</strong> protecting medical devices and images (IoMT forensics, PACS/DICOM security), investigating the cloud and exposing deepfakes.</p>
      <p><strong>Roots:</strong> steganography and biometric data security.</p>
      <h4>Ideas in print</h4>
      <ul className="list">
        <li>“Secured Biometric Signal Transfer using Steganography”, IJET (2017)</li>
        <li>“Quantum Cryptography for Health Data Security – A Review”, IJSR (2024)</li>
      </ul>
      <h4>Innovation in the pipeline</h4>
      <p>Two Indian applications on AI-based healthcare cyber-attack prevention and online examination monitoring.</p>
      <h4>Making an impact</h4>
      <ul className="list">
        <li>Cyber Security Center of Excellence lab under K-FIST L2 (₹20 lakh)</li>
        <li>AICTE ATAL faculty development programme on AI-based cyber security</li>
        <li>Led a student delegation to Florida International University, USA (2025)</li>
      </ul>
      <p>Email: <a href="mailto:Srinidhi.ga@ssse.in">Srinidhi.ga@ssse.in</a></p>
    </>,
  },
];

export default function GlobalLeadership() {
  return (
    <section id="global-leadership" className="section gl" aria-labelledby="gl-h"><div className="wrap">
      <Image className="gl-logo" src="/logo.jpeg" alt="Vyoma Eduventures LLP logo" width={1280} height={657} />
      <h2 id="gl-h">Global Leadership &amp; Distinguished Patronage</h2>
      <p className="gl-lead">Distinguished academics associated with Vyoma Eduventures, reflecting our commitment to global academic excellence, research, innovation and technology education.</p>
      {profiles.map(p => (
        <article key={p.id} id={p.id} className="gl-card">
          <div className="gl-photo"><Image src={p.photo} alt={p.name} fill sizes="(max-width: 860px) 100vw, 300px" style={{ objectFit: "cover", objectPosition: p.position }} /></div>
          <div className="gl-body">
            <span className="gl-role">{p.role}</span>
            <h3>{p.name}</h3>
            <p className="gl-title">{p.title}</p>
            <p>{p.intro}</p>
            <details><summary>Read complete academic profile</summary>{p.full}</details>
          </div>
        </article>
      ))}
    </div></section>
  );
}
