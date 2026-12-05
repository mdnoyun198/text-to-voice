// Hero-hide/show
function HeroHighlights() {
  return (
    <div className="flex w-full flex-col gap-4 border-t border-theme-border pt-6 xs:flex-row xs:gap-6">
      <div className="xs:flex-1">
        <p className="text-sm font-semibold">AI Voice Engine</p>
        <p className="mt-1 text-xs text-theme-gray sm:text-sm">Smart prompt-to-speech synthesis</p>
      </div>

      <div className="xs:flex-1">
        <p className="text-sm font-semibold">Instant Output</p>
        <p className="mt-1 text-xs text-theme-gray sm:text-sm">Generate voice clips in seconds</p>
      </div>

      <div className="xs:flex-1">
        <p className="text-sm font-semibold">Business Ready</p>
        <p className="mt-1 text-xs text-theme-gray sm:text-sm">Consistent tone for brand work</p>
      </div>
    </div>
  );
}

export default HeroHighlights;