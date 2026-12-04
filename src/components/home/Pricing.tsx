import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const plans = [
  {
    name: "Starter Deposit",
    deposit: "$10",
    rate: "$0.15 / voice",
    proRate: "$0.30 / studio voice",
    note: "Try voice generation with a small wallet balance",
    badge: "Flexible",
  },
  {
    name: "Creator Pack",
    deposit: "$25",
    rate: "$0.12 / voice",
    proRate: "$0.25 / studio voice",
    note: "Best for regular content & client voiceovers",
    badge: "Popular",
  },
  {
    name: "Business Wallet",
    deposit: "$50",
    rate: "$0.10 / voice",
    proRate: "$0.22 / studio voice",
    note: "Lowest per-voice cost for steady business volume",
    badge: "Best Margin",
  },
];

function Pricing() {
  return (
    <section
      id="pricing"
      className="w-full sm:py-0"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs sm:text-sm font-medium text-(--theme-color)">
              Wallet &amp; Pay-Per-Voice Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              Deposit Dollars, Pay Per Generated Voice
            </h2>
            <p className="text-sm sm:text-base text-(--theme-gray)">
              Add balance to your wallet and generate voices one by one. Every
              voice deducts a clear per-voice amount from your total balance with
              no forced monthly lock-in.
            </p>
          </div>

          {/* Live Sample Balance Box */}
          <div className="rounded-2xl border border-(--theme-border) px-5 py-3.5 flex items-center justify-between md:justify-end gap-6">
            <div>
              <span className="text-xs text-(--theme-gray) block">
                Total Balance
              </span>
              <span className="text-xl font-bold">$25.00</span>
            </div>
            <div className="text-right border-l border-(--theme-border) pl-6">
              <span className="text-xs text-(--theme-gray) block">
                Est. Voices Left
              </span>
              <span className="text-sm font-semibold text-(--theme-color)">
                ~208 Standard Voices
              </span>
            </div>
          </div>
        </div>

        {/* Deposit Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="rounded-2xl border border-(--theme-border) p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-lg font-semibold">{plan.name}</h3>
                  <span className="text-xs font-medium px-2.5 py-1 rounded-full border border-(--theme-border) text-(--theme-color)">
                    {plan.badge}
                  </span>
                </div>

                <div>
                  <span className="text-3xl sm:text-4xl font-bold">
                    {plan.deposit}
                  </span>
                  <span className="text-xs sm:text-sm text-(--theme-gray) ml-2">
                    wallet deposit
                  </span>
                </div>

                <p className="text-sm text-(--theme-gray)">{plan.note}</p>

                <div className="border-t border-(--theme-border) pt-4 space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-(--theme-gray)">Standard Voice</span>
                    <span className="font-semibold">{plan.rate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-(--theme-gray)">Studio / Pro Tone</span>
                    <span className="font-semibold">{plan.proRate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-(--theme-gray)">Balance Deduction</span>
                    <span className="font-medium text-(--theme-color)">
                      Per voice generated
                    </span>
                  </div>
                </div>
              </div>

              <button
                type="button"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, var(--theme-color), #4f46e5)",
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-(--background) text-sm font-semibold cursor-pointer"
              >
                <span>Deposit {plan.deposit}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        
      </div>
    </section>
  );
}

export default Pricing;