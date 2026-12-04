"use client";

import Link from "next/link";
import { ChevronsLeft, ChevronsRight, PlusCircle } from "lucide-react";

type Props = {
  collapsed: boolean;
  onToggle: () => void;
};

// Hardcoded for now – will come from backend later
const user = {
  name: "mdnoyun",
  email: "mdnoyun198@gmail.com",
};

function Topbar({ collapsed, onToggle }: Props) {
  return (
    <header className="sticky top-0 z-30 flex h-22 items-center justify-between gap-3 border-b border-theme-border bg-white/90 px-4 backdrop-blur md:px-6">
      {/* Left */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onToggle}
          aria-label="Toggle sidebar"
          className="hidden size-10 shrink-0 items-center justify-center rounded-xl border border-theme-border text-theme-gray transition hover:bg-theme/10 hover:text-theme md:inline-flex"
        >
          {collapsed ? <ChevronsRight className="size-4" /> : <ChevronsLeft className="size-4" />}
        </button>

        <div className="min-w-0">
          <h1 className="truncate text-base font-bold text-foreground md:text-lg">
            Welcome back, <span className="text-theme">{user.name}</span>
          </h1>
          <p className="truncate text-sm text-theme-gray">Ready to create voice</p>
        </div>
      </div>

      {/* Right */}
      <div className="flex shrink-0 items-center gap-3 md:gap-4">
        <Link
          href="/create-voice"
          className="inline-flex items-center gap-2 rounded-xl bg-linear-to-r from-theme to-indigo-600 px-3 py-2.5 text-sm font-medium text-white shadow-md shadow-theme/30 transition hover:opacity-90 md:px-5"
        >
          <PlusCircle className="size-6" />
          <span className="hidden sm:inline">Create Voice</span>
        </Link>

        <div className="hidden h-10 w-px bg-theme-border md:block" />

        <div className="hidden text-right md:block">
          <p className="text-sm font-medium text-foreground">{user.name}</p>
          <p className="text-xs text-theme-gray">{user.email}</p>
        </div>

        <div className="relative">
          <div className="flex size-11 items-center justify-center rounded-xl bg-linear-to-br from-theme to-indigo-600 text-sm font-semibold text-white md:size-11">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-white bg-emerald-500" />
        </div>
      </div>
    </header>
  );
}

export default Topbar;