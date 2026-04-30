import type { CSSProperties } from "react";
import { motion } from "motion/react";
import { DesignHeaderNav } from "@/app/components/DesignHeaderNav";
import { INSTAGRAM_URL, CONTACT_MAILTO } from "@/lib/social";
import aboutWoman from "@/assets/about/about-woman.png";
import aboutPennsylvania from "@/assets/about/about-pennsylvania.png";
import aboutLake from "@/assets/about/about-lake.png";
import aboutMilanArch from "@/assets/about/about-milan-arch.png";
import aboutTennessee from "@/assets/about/about-tennessee.png";

const ABOUT_PHOTO_BORDER = "9px solid #cdd3d9";
const ABOUT_PHOTO_SHADOW =
  "0 10px 28px rgba(17, 57, 103, 0.18), 0 4px 12px rgba(0, 0, 0, 0.14)";

function FramedPhoto({
  src,
  alt,
  style,
  objectPosition,
  className,
}: {
  src: string;
  alt: string;
  style: CSSProperties;
  objectPosition: string;
  className?: string;
}) {
  return (
    <div
      className={`box-border shrink-0 overflow-hidden bg-[#e8eaec] ${className ?? ""}`}
      style={{
        border: ABOUT_PHOTO_BORDER,
        boxShadow: ABOUT_PHOTO_SHADOW,
        ...style,
      }}
    >
      <img
        src={src}
        alt={alt}
        className="block size-full object-cover"
        style={{ objectPosition }}
        draggable={false}
      />
    </div>
  );
}

export default function AboutPage() {
  return (
    <motion.div
      className="relative size-full bg-[#f9f3e7]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="absolute left-0 top-[175px] h-[656px] w-[1728px] bg-white" />
      <DesignHeaderNav second={{ to: "/work", label: "work" }} />

      {/* Pennsylvania — wide landscape, back layer */}
      <div
        className="absolute left-[392px] top-[283px] z-[10] flex h-[200.5px] w-[321.65px] items-center justify-center"
      >
        <div className="flex-none rotate-[-2.5deg]">
          <FramedPhoto
            src={aboutPennsylvania}
            alt="Pennsylvania Welcomes You highway sign, black and white"
            style={{ width: 316, height: 191 }}
            objectPosition="50% 44%"
          />
        </div>
      </div>

      {/* Lake — square crop, behind arch and woman */}
      <div
        className="absolute left-[380px] top-[462px] z-[11] flex h-[321.639px] w-[362.243px] items-center justify-center"
      >
        <div className="flex-none rotate-[-5deg]">
          <FramedPhoto
            src={aboutLake}
            alt="Sailboats on a clear blue mountain lake"
            style={{ width: 316, height: 264 }}
            objectPosition="50% 52%"
          />
        </div>
      </div>

      {/* Tennessee — vertical marquee, mid layer */}
      <div
        className="absolute left-[693px] top-[425px] z-[12] flex h-[318.264px] w-[359.662px] items-center justify-center"
      >
        <div className="flex-none rotate-[9deg]">
          <FramedPhoto
            src={aboutTennessee}
            alt="Downtown Knoxville Tennessee Theatre marquee, black and white"
            style={{ width: 316, height: 264 }}
            objectPosition="56% 42%"
          />
        </div>
      </div>

      {/* Milan arch — square, on top of PA / lake */}
      <div
        className="absolute left-[671px] top-[229px] z-[20] flex h-[268.099px] w-[266.605px] items-center justify-center"
      >
        <div className="flex-none rotate-[12deg]">
          <FramedPhoto
            src={aboutMilanArch}
            alt="Arco della Pace sculptures and columns against blue sky"
            style={{ width: 213.173, height: 210.839 }}
            objectPosition="50% 28%"
          />
        </div>
      </div>

      {/* Woman — tall portrait, foremost on the left */}
      <div
        className="absolute left-[62.12px] top-[264.65px] z-[30] flex h-[520.699px] w-[375.759px] items-center justify-center"
      >
        <div className="flex-none rotate-[-6.5deg]">
          <FramedPhoto
            src={aboutWoman}
            alt="Portrait on a cobblestone street with pink building and palm trees"
            style={{ width: 316, height: 484 }}
            objectPosition="52% 38%"
          />
        </div>
      </div>

      <div className="absolute left-[1145px] top-[175px] flex h-[656px] w-[482px] flex-col justify-center whitespace-pre-wrap font-['Sorts_Mill_Goudy',serif] text-[20px] font-normal leading-normal text-[#113967]">
        <p className="mb-0">
          Hi! I'm Paige! I am a graphic design student studying at the University of Tennessee, but I am
          originally from Pennsylvania. I love editorial design, branding, and illustration. I enjoy problem
          solving and tackling new challenges.
        </p>
        <p className="mb-0 mt-5">
          If I am not doing studio work, I love to travel to new places, read novels, play card games, and cook
          amazing food. I am looking forward to furthering my education in graphic design and pursuing my career.
        </p>
      </div>
      <a
        href={CONTACT_MAILTO}
        aria-label="Email pboone1@vols.utk.edu"
        className="absolute left-[782px] top-[882px] w-[146px] -translate-x-1/2 cursor-pointer text-center font-['Cedarville_Cursive',cursive] text-[18pt] not-italic leading-[normal] text-[#113967] no-underline hover:opacity-80"
      >
        email
      </a>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute left-[928.5px] top-[882px] w-[179px] -translate-x-1/2 cursor-pointer text-center font-['Cedarville_Cursive',cursive] text-[18pt] not-italic leading-[normal] text-[#113967] no-underline hover:opacity-80"
      >
        instagram
      </a>
    </motion.div>
  );
}
