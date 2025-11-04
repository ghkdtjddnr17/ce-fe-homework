"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, FileText } from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const menus = [
    { href: "/", label: "홈", icon: Home },
    { href: "/board", label: "서비스 게시판", icon: FileText },
  ];

  return (
    <aside
      className="
        w-[220px] h-full flex flex-col
        border-r border-[#E5E8EB]
        bg-white/70 backdrop-blur-sm
        shadow-[inset_-1px_0_0_#E5E8EB]
        py-6
      "
    >
      <nav className="flex flex-col space-y-1 px-4">
        {menus.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`
                flex items-center gap-3 px-4 py-3 rounded-lg text-[15px] font-medium transition-all
                ${active
                  ? "bg-[#F7F8FA] text-[#191919]"
                  : "text-[#737A87] hover:bg-[#F7F8FA] hover:text-[#191919]"
                }
              `}
            >
              <Icon size={18} strokeWidth={1.8} />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
