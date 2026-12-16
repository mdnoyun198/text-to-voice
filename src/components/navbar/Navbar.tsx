"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AudioLines, CreditCard, Mic, LogOut, UserRound, type LucideIcon } from "lucide-react";

export type NavItem = { label: string; href: string; icon: LucideIcon };

export const navItems: NavItem[] = [
  { label: "Create Voice", href: "/create-voice", icon: Mic },
  { label: "Created Voices", href: "/voices", icon: AudioLines },
  { label: "Subscriptions", href: "/subscriptions", icon: CreditCard },
  { label: "Profile", href: "/profile", icon: UserRound },
];

export const isActive = (pathname: string, href: string) =>
  pathname === href || pathname.startsWith(href + "/");

function Navbar({ collapsed }: { collapsed: boolean }) {

  const pathname = usePathname();

  return (
    <>
      {/* Desktop: sticky sidebar (icon + label) */}
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 self-start flex-col border-r border-theme-border bg-white transition-[width] duration-300 md:flex ${collapsed ? "w-20" : "w-38 lg:w-54 xl:w-64"
          }`}
      >
        <div className="flex h-18 items-center justify-center px-4">
          <Link href="/" className="truncate text-md lg:text-2xl font-bold text-theme">
            {collapsed ? "TV" : "PromptToVoice"}
          </Link>
        </div>

        <nav className="mt-6 flex flex-col gap-2 px-4 lg:px-8">
          {navItems.map(({ label, href, icon: Icon }) => {
            const active = isActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                title={label}
                className={`flex flex-col xl:flex-row items-center gap-3 rounded-xl border px-3 py-2.5 xl:py-3.5 text-sm transition ${collapsed ? "justify-center bg-transparent px-4 border-0" : ""
                  } ${active
                    ? "border-theme/20 bg-theme/10 font-medium text-theme"
                    : "border-transparent text-theme-gray hover:bg-theme/5 hover:text-theme"
                  }`}
              >
                <Icon className="size-5 shrink-0" />
                {!collapsed && <span className="truncate">{label}</span>}

              </Link>
            );
          })}
        </nav>

        <div className="mt-auto border-t border-theme-border p-4">
          <button
            type="button"
            title="Logout"
            className={`flex w-full items-center gap-3 rounded-xl px-8 py-2.5 text-sm font-medium text-red-600 transition hover:bg-red-50 ${collapsed ? "justify-center" : ""
              }`}
          >
            <LogOut className="size-5 shrink-0" />
            {!collapsed && <span>Logout</span>}
          </button>
        </div>

      </aside>

      {/* Mobile: bottom nav (icon only) */}
      <nav className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 gap-1 border-t border-theme-border bg-white px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] md:hidden">
        {navItems.map(({ label, href, icon: Icon }) => {
          const active = isActive(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              aria-label={label}
              className={`flex items-center justify-center rounded-xl py-4 transition ${active ? "bg-theme/10 text-theme" : "text-theme-gray"
                }`}
            >
              <Icon className="size-6" />
            </Link>
          );
        })}
      </nav>
    </>
  );
}

export default Navbar;