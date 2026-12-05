
function WalletBalance() {
  return (
    <div className="flex w-full items-center justify-between gap-6 rounded-2xl border border-theme-border px-5 py-4 md:w-auto md:shrink-0">
      <div>
        <span className="block text-xs text-theme-gray">Total Balance</span>
        <span className="text-xl font-bold">$25.00</span>
      </div>
      <div className="border-l border-theme-border pl-6 text-right">
        <span className="block text-xs text-theme-gray">Est. Voices Left</span>
        <span className="text-sm font-semibold text-theme">~208 Standard Voices</span>
      </div>
    </div>
  );
}

export default WalletBalance;