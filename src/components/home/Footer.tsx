import React from "react";
import Link from "next/link";

function Footer() {
  return (
    <footer className="w-full pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Brand Info */}
          <div className="space-y-1">
            <Link
              href="/"
              className="inline-flex items-center text-xl font-bold text-(--theme-color)"
            >
              PromptToVoice
            </Link>
            <p className="text-xs sm:text-sm text-(--theme-gray)">
              Prompt-to-voice generation for business and creative workflows.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-6 text-sm font-medium text-(--theme-gray)">
            <Link href="#features">Features</Link>
            <Link href="#pricing">Pricing</Link>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-(--theme-gray)">
          <p>&copy; 2026 PromptToVoice. All rights reserved.</p>
          <p>Simple pay-per-voice wallet system</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;