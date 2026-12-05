import Link from "next/link";
import { ArrowRight, ChevronDown } from "lucide-react";

function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-theme-border bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        <div className="flex items-center gap-8">
          <Link href="/" className="text-xl font-bold">
            PromptToVoice
          </Link>

          <nav className="hidden items-center gap-6 text-theme-gray md:flex">
            <Link href="#features" className="hover:text-theme">Features</Link>
            <Link href="#pricing" className="hover:text-theme">Pricing</Link>
          </nav>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link href="/login" className="rounded-xl px-4 py-2.5 text-theme-gray hover:text-theme">
            Sign in
          </Link>
          <Link
            href="/signup"
            className="flex items-center gap-2 rounded-xl bg-theme px-4 py-2.5 font-medium text-white hover:opacity-90"
          >
            Get Started
            <ArrowRight className="size-4" />
          </Link>
        </div>

        <details className="group relative md:hidden">
          <summary className="flex cursor-pointer list-none items-center gap-1.5 rounded-xl bg-theme px-4 py-2.5 text-sm font-semibold text-white [&::-webkit-details-marker]:hidden">
            Menu
            <ChevronDown className="size-4 transition-transform group-open:rotate-180" />
          </summary>

          <div className="absolute right-0 top-full mt-3 flex w-56 flex-col gap-1 rounded-2xl border border-theme-border bg-white p-2 shadow-lg">
            <Link href="#features" className="rounded-xl px-3 py-2.5 text-theme-gray hover:bg-gray-50">
              Features
            </Link>
            <Link href="#pricing" className="rounded-xl px-3 py-2.5 text-theme-gray hover:bg-gray-50">
              Pricing
            </Link>
            <Link href="/login" className="rounded-xl border-t border-theme-border px-3 py-2.5 text-theme-gray hover:bg-gray-50">
              Sign in
            </Link>
            <Link
              href="/signup"
              className="mt-1 flex items-center justify-center gap-2 rounded-xl bg-theme px-3 py-2.5 font-medium text-white hover:opacity-90"
            >
              Get Started
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </details>

      </div>
    </header>
  );
}

export default Navbar;