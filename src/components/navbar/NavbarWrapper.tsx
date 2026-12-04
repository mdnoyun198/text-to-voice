"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Navbar, { isActive, navItems } from "./Navbar";
import Topbar from "./Topbar";

function NavbarWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  const showNav = navItems.some((item) => isActive(pathname, item.href));

  // Other routes (home, login, signup...) -> no navbar/topbar
  if (!showNav) return <>{children}</>;

  return (
    <div className="flex min-h-screen w-full">
      <Navbar collapsed={collapsed} />

      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
        <main className="flex-1 p-4 pb-24 md:p-8">{children}</main>
      </div>
    </div>
  );
}

export default NavbarWrapper;