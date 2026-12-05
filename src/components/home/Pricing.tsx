import SectionHeading from "./SectionHeading";
import WalletBalance from "./WalletBalance";
import PricingCard from "./PricingCard";

// Pricing section
function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 sm:py-16">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 sm:px-6 lg:px-8">

        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Wallet & Pay-Per-Voice Pricing"
            title="Deposit Dollars, Pay Per Generated Voice"
            text="Add balance to your wallet and generate voices one by one. Every voice deducts a clear per-voice amount from your total balance with no forced monthly lock-in."
          />
          <WalletBalance />
        </div>

        <div className="flex flex-col gap-6 md:flex-row">
          <PricingCard
            name="Starter Deposit"
            deposit="$10"
            rate="$0.15 / voice"
            proRate="$0.30 / studio voice"
            note="Try voice generation with a small wallet balance"
            badge="Flexible"
          />
          <PricingCard
            featured
            name="Creator Pack"
            deposit="$25"
            rate="$0.12 / voice"
            proRate="$0.25 / studio voice"
            note="Best for regular content & client voiceovers"
            badge="Popular"
          />
          <PricingCard
            name="Business Wallet"
            deposit="$50"
            rate="$0.10 / voice"
            proRate="$0.22 / studio voice"
            note="Lowest per-voice cost for steady business volume"
            badge="Best Value"
          />
        </div>

      </div>
    </section>
  );
}

export default Pricing;