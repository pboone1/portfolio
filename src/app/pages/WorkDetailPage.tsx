import { motion } from "motion/react";
import { DesignHeaderNav } from "@/app/components/DesignHeaderNav";
import { useArenaPortfolio } from "@/lib/useArenaPortfolio";
import { INSTAGRAM_URL, CONTACT_MAILTO } from "@/lib/social";

const DETAIL_SLOTS = [
  "h-[484px] left-[92px] top-[283px] w-[316px]",
  "h-[191px] left-[443px] top-[283px] w-[316px]",
  "h-[264px] left-[443px] top-[503px] w-[316px]",
  "h-[264px] left-[794px] top-[503px] w-[316px]",
];

export default function WorkDetailPage() {
  const { detailUrls } = useArenaPortfolio();

  return (
    <motion.div
      className="bg-[#f9f3e7] relative size-full"
      initial={{ rotateY: -90, scale: 0.9 }}
      animate={{ rotateY: 0, scale: 1 }}
      transition={{ duration: 0.6 }}
      style={{ transformStyle: "preserve-3d" }}
    >
      <div className="absolute bg-white h-[656px] left-0 top-[175px] w-[1728px]" />
      <DesignHeaderNav second={{ to: "/about", label: "about" }} />
      <p className="absolute font-['Castoro_Titling',serif] h-[52px] leading-[normal] left-[92px] not-italic text-[#113967] text-[24px] top-[238px] w-[386px]">
        TITLE
      </p>

      {DETAIL_SLOTS.map((boxClass, i) => {
        const src = detailUrls[i];
        return (
          <div
            key={i}
            className={`absolute bg-[rgba(17,57,103,0.18)] ${boxClass} overflow-hidden`}
          >
            {src ? (
              <img
                src={src}
                alt=""
                className="w-full h-full object-cover pointer-events-none"
              />
            ) : null}
          </div>
        );
      })}

      <p className="absolute font-['Castoro_Titling',serif] h-[191px] leading-[normal] left-[794px] not-italic text-[24px] text-black top-[283px] w-[316px]">
        Fill with lorem ipsum blabla bfnuwirbfwkj fubwsubfn;aksjbf wrubgfhsukabng wrghbskjbn rubgfskjd rgbusjf thr
      </p>
      <div className="absolute font-['Castoro_Titling',serif] h-[484px] leading-[0] left-[1145px] not-italic text-[24px] text-black top-[283px] w-[482px] whitespace-pre-wrap">
        <p className="leading-[normal] mb-0">
          Fill with lorem ipsum blabla bfnuwirbfwkj fubwsubfn;aksjbf wrubgfhsukabng wrghbskjbn rubgfskjd rgbusjf thr
        </p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal] mb-0">
          Fill with lorem ipsum blabla bfnuwirbfwkj fubwsubfn;aksjbf wrubgfhsukabng wrghbskjbn rubgfskjd rgbusjf thr
        </p>
        <p className="leading-[normal] mb-0">​</p>
        <p className="leading-[normal]">
          Fill with lorem ipsum blabla bfnuwirbfwkj fubwsubfn;aksjbf wrubgfhsukabng wrghbskjbn rubgfskjd rgbusjf thr
        </p>
      </div>
      <a
        href={CONTACT_MAILTO}
        aria-label="Email pboone1@vols.utk.edu"
        className="-translate-x-1/2 absolute font-['Cedarville_Cursive',cursive] leading-[normal] left-[782px] not-italic text-[#113967] text-[18pt] text-center top-[882px] w-[146px] cursor-pointer no-underline hover:opacity-80"
      >
        email
      </a>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="-translate-x-1/2 absolute font-['Cedarville_Cursive',cursive] leading-[normal] left-[928.5px] not-italic text-[#113967] text-[18pt] text-center top-[882px] w-[179px] cursor-pointer no-underline hover:opacity-80"
      >
        instagram
      </a>
    </motion.div>
  );
}
