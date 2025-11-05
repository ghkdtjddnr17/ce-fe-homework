import HeaderDropdown from "@/components/common/dropdowns/HeaderDropdown";

export default function Header() {
  return (
    <header className="
      flex items-center justify-between
      h-[64px] px-10
      bg-white/80 backdrop-blur-sm
      border-b border-[#E5E8EB]
      shadow-[0_1px_3px_rgba(0,0,0,0.06)]
      sticky top-0 z-50
    ">
      <h1 className="text-[18px] font-semibold tracking-tight text-[#191919] select-none">
        Kakao Enterprise <span className="font-normal text-[#737A87]">Dashboard</span>
      </h1>

      <HeaderDropdown />
    </header>
  );
}
