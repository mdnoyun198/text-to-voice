import Link from "next/link";
import { ArrowRight, ArrowDown } from "lucide-react";
import StudioCard from "./StudioCard";
import HeroHighlights from "./HeroHighlights";

// Hero section
function Hero() {
  return (
    <section id="home" className="w-full py-10 sm:py-12 lg:py-14">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col gap-10 lg:flex-row lg:gap-12">

          <div className="flex flex-col items-start gap-6 lg:flex-1">

            <div className="inline-flex items-center gap-2 rounded-full border border-theme-border px-3.5 py-1.5 text-xs font-medium text-theme-gray sm:text-sm">
              <span className="size-2 rounded-full bg-theme" />
              AI Prompt-to-Voice Platform
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-4xl xl:text-5xl">
              Generate <span className="text-theme">Studio Voice</span>
              <span className="block">in Seconds</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-theme-gray sm:text-lg">
              Turn simple text prompts into natural, expressive voiceovers for your
              business, ads, tutorials, and client work. Type your script, pick your
              tone and pace, and generate ready-to-use voice audio instantly.
            </p>

            <div className="flex w-full max-w-xl flex-col gap-3 xs:flex-row">
              <Link
                href="/create-voice"
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-theme to-indigo-600 px-6 py-4 font-semibold text-background hover:opacity-90"
              >
                Start Free Credit
                <ArrowRight className="size-4" />
              </Link>

              <Link
                href="#pricing"
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-theme-border px-6 py-4 font-medium text-theme-gray hover:border-theme hover:text-theme"
              >
                View Pricing
                <ArrowDown className="size-4" />
              </Link>
            </div>

            <div className="hidden w-full lg:block">
              <HeroHighlights />
            </div>

          </div>

          <StudioCard />

        </div>

        <div className="lg:hidden">
          <HeroHighlights />
        </div>

      </div>
    </section>
  );
}

export default Hero;