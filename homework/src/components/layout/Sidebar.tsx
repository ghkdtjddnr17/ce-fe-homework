"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, FileText, type LucideIcon } from "lucide-react";
import { memo, useMemo } from "react";

type MenuItem = {
  href: string;
  label: string;
  icon: LucideIcon;
};

const MENUS: readonly MenuItem[] = [
  { href: "/", label: "홈", icon: Home },
  { href: "/board", label: "서비스 게시판", icon: FileText },
] as const;

function matchActive(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

type NavItemProps = MenuItem & { active: boolean };

const NavItem = memo(function NavItem({ href, label, icon: Icon, active }: NavItemProps) {
  const base = "flex items-center gap-3 px-4 py-3 rounded-lg text-[15px] font-medium transition-all";
  const cls = active ? "bg-bg text-text" : "text-muted hover:bg-bg hover:text-text";
  return (
    <Link href={href} className={`${base} ${cls}`}>
      <Icon size={18} strokeWidth={1.8} />
      {label}
    </Link>
  );
});

export default function Sidebar() {
  const pathname = usePathname();

  const items = useMemo(
    () => MENUS.map((m) => ({ ...m, active: matchActive(pathname, m.href) })),
    [pathname]
  );

  return (
    <aside className="w-[220px] h-full flex flex-col border-r border-border bg-surface/70 backdrop-blur-sm shadow-[inset_-1px_0_0_var(--color-border)] py-6">
      <nav className="flex flex-col space-y-1 px-4">
        {items.map((item) => (
          <NavItem key={item.href} {...item} />
        ))}
      </nav>
    </aside>
  );
}

