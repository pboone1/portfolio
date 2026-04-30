import { INSTAGRAM_URL } from "@/lib/social";

export default function MacBookPro() {
  return (
    <div className="bg-[#f9f3e7] relative size-full" data-name="MacBook Pro 16' - 6">
      <div className="absolute bg-white h-[656px] left-0 top-[175px] w-[1728px]" />
      <p className="-translate-x-1/2 absolute font-['Cedarville_Cursive',cursive] h-[56px] leading-[normal] left-[144px] not-italic text-[#113967] text-[24pt] text-center top-[36px] w-[300px]">paige boone</p>
      <p className="-translate-x-1/2 absolute font-['Castoro_Titling',serif] h-[41px] leading-[normal] left-[782px] not-italic text-[#113967] text-[20.4px] text-center top-[898px] w-[146px]">email</p>
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="-translate-x-1/2 absolute font-['Castoro_Titling',serif] h-[41px] leading-[normal] left-[928.5px] not-italic text-[#113967] text-[20.4px] text-center top-[898px] w-[179px] cursor-pointer hover:opacity-80"
      >
        instagram
      </a>
      <p className="-translate-x-1/2 absolute font-['Castoro_Titling',serif] h-[52px] leading-[normal] left-[864px] not-italic text-[#113967] text-[40px] text-center top-[100px] w-[386px]">WORK</p>
      <p className="absolute font-['Castoro_Titling',serif] h-[52px] leading-[normal] left-[86px] not-italic text-[#113967] text-[24px] top-[245px] w-[386px]">TITLE</p>
      <p className="absolute font-['Castoro_Titling',serif] h-[52px] leading-[normal] left-[472px] not-italic text-[#113967] text-[24px] top-[607px] w-[386px]">TITLE</p>
      <p className="absolute font-['Castoro_Titling',serif] h-[52px] leading-[normal] left-[1018px] not-italic text-[#113967] text-[24px] top-[347px] w-[386px]">TITLE</p>
      <p className="absolute font-['Castoro_Titling',serif] h-[52px] leading-[normal] left-[1369px] not-italic text-[#113967] text-[24px] top-[219px] w-[386px]">TITLE</p>
      <p className="-translate-x-1/2 absolute font-['Castoro_Titling',serif] h-[41px] leading-[normal] left-[1390px] not-italic text-[#113967] text-[40px] text-center top-[44px] w-[146px]">WORK</p>
      <p className="-translate-x-1/2 absolute font-['Castoro_Titling',serif] h-[41px] leading-[normal] left-[1570px] not-italic text-[#113967] text-[40px] text-center top-[44px] w-[146px]">ABOUT</p>
      <div className="absolute bg-[rgba(17,57,103,0.18)] h-[484px] left-[86px] top-[290px] w-[316px]" />
      <div className="absolute bg-[rgba(17,57,103,0.18)] h-[360px] left-[472px] top-[232px] w-[476px]" />
      <div className="absolute bg-[rgba(17,57,103,0.18)] h-[360px] left-[1017px] top-[399px] w-[284px]" />
      <div className="absolute bg-[rgba(17,57,103,0.18)] h-[458px] left-[1369px] top-[271px] w-[274px]" />
    </div>
  );
}