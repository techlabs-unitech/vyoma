
import Image from "next/image";

export type PathwayKind =
  | "school"
  | "puc"
  | "ug"
  | "pro"
  | "exam"
  | "tech"
  | "voc";

const pathwayPhotos: Record<
  PathwayKind,
  { src: string; alt: string }
> = {
  school: {
    src: "/images/visuals/school.png",
    alt: "Schoolchildren and a teacher working in a maths lab",
  },
  puc: {
    src: "/images/visuals/puc.png",
    alt: "Higher secondary students studying together",
  },
  ug: {
    src: "/images/visuals/ug.png",
    alt: "University students studying together on a campus lawn",
  },
  pro: {
    src: "/images/visuals/pro.png",
    alt: "A student studying accounting with a spreadsheet on a laptop",
  },
  exam: {
    src: "/images/visuals/exam.png",
    alt: "Students studying with stacks of books in a library for competitive exams",
  },
  tech: {
    src: "/images/visuals/tech.png",
    alt: "Students working on coding and robotics in a computer lab",
  },
  voc: {
    src: "/images/visuals/voc.png",
    alt: "Students learning hands-on skills such as photography and electronics",
  },
};

function Photo({
  src,
  alt,
  position = "center",
}: {
  src: string;
  alt: string;
  position?: string;
}) {
  return (
    <div className="visual-photo">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 620px) 100vw, (max-width: 1000px) 50vw, 40vw"
        style={{
          objectFit: "cover",
          objectPosition: position,
        }}
      />
    </div>
  );
}

export function PathwayIllustration({
  kind,
}: {
  kind: PathwayKind;
}) {
  return <Photo {...pathwayPhotos[kind]} />;
}

export function LiveClassIllustration() {
  return (
    <Photo
      src="/images/visuals/live-class.png"
      alt="Student attending an online learning session"
    />
  );
}

export function CounsellingIllustration() {
  return (
    <Photo
      src="/images/visuals/counselling.png"
      alt="An education counsellor discussing learning options with students"
    />
  );
}
