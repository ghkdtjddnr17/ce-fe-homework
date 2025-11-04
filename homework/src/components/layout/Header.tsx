import { Settings } from "lucide-react"; // 아이콘 라이브러리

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
      <button
        aria-label="설정"
        className="
          p-2 rounded-md
          text-[#737A87]
          hover:text-[#191919] hover:bg-[#F7F8FA]
          transition-all duration-150
        "
      >
        <Settings size={20} strokeWidth={1.8} />
      </button>
    </header>
  );
}
