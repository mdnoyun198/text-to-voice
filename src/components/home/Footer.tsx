import Link from "next/link";

// Footer
function Footer() {
  return (
    <footer className="mt-8 w-full border-t border-theme-border py-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1">
            <Link href="/" className="text-xl font-bold text-theme">
              PromptToVoice
            </Link>
            <p className="text-xs text-theme-gray sm:text-sm">
              Prompt-to-voice generation for business and creative workflows.
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm font-medium text-theme-gray">
            <Link href="#features" className="hover:text-theme">Features</Link>
            <Link href="#pricing" className="hover:text-theme">Pricing</Link>
          </div>
        </div>

        <div className="flex flex-col gap-2 text-xs text-theme-gray sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 PromptToVoice. All rights reserved.</p>
          <p>Simple pay-per-voice wallet system</p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;