"use client";

import { useState } from "react";
import {
  Calculator,
  Check,
  Clock,
  CreditCard,
  Info,
  Lock,
  Wallet,
} from "lucide-react";

// ---- Pricing rules (hardcoded idea, adjust later) ----
const RATE_PER_1000_CHARS = 0.5; // $0.50 per 1,000 characters
const MIN_CHARGE = 0.05; // smallest charge for any voice
const MAX_CHARS = 1500; // same limit as Create Voice page
const CHARS_PER_SECOND = 15; // used to estimate audio length

const multipliers: { value: string; label: string; x: number }[] = [
  { value: "male", label: "Male", x: 1 },
  { value: "female", label: "Female", x: 1 },
  { value: "child", label: "Child", x: 1 },
  { value: "cartoon", label: "Cartoon", x: 1.5 },
];

const packs = [
  { id: "starter", name: "Starter", price: 5, bonus: 0, note: "Good for trying things out" },
  { id: "popular", name: "Popular", price: 20, bonus: 1, note: "Best for regular use", popular: true },
  { id: "pro", name: "Pro", price: 50, bonus: 5, note: "For heavy creators" },
];

const examples = [100, 500, 1000, 1500];

// Hardcoded for now – will come from backend later
const balance = 12.5;

const money = (n: number) => `$${n.toFixed(2)}`;

function calcCost(chars: number, multiplier: number) {
  if (chars <= 0) return 0;
  return Math.max((chars / 1000) * RATE_PER_1000_CHARS * multiplier, MIN_CHARGE);
}

function formatDuration(chars: number) {
  const total = Math.ceil(chars / CHARS_PER_SECOND);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function Subscriptions() {
  const [selectedPack, setSelectedPack] = useState("popular");

  // Calculator
  const [chars, setChars] = useState(600);
  const [calcType, setCalcType] = useState("female");

  const pack = packs.find((p) => p.id === selectedPack)!;
  const multiplier = multipliers.find((m) => m.value === calcType)?.x ?? 1;
  const estCost = calcCost(chars, multiplier);

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Subscriptions</h1>
        <p className="mt-1 text-sm text-theme-gray md:text-base">
          Add funds to your balance and see how pricing works. You only pay for the voices you create.
        </p>
      </div>

      {/* Balance + packs */}
      <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
        <section className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-theme to-indigo-700 p-5 text-white shadow-lg shadow-theme/30 md:p-6">
          <div>
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Wallet className="size-4" />
              Available balance
            </div>
            <p className="mt-2 text-4xl font-bold">{money(balance)}</p>
          </div>
          <p className="mt-6 border-t border-white/20 pt-4 text-sm text-white/80">
            Enough for about{" "}
            <span className="font-semibold text-white">
              {Math.floor(balance / calcCost(MAX_CHARS, 1))}
            </span>{" "}
            full-length voices ({MAX_CHARS.toLocaleString()} characters each).
          </p>
        </section>

        <section className="rounded-2xl border border-theme-border bg-white p-5 md:p-6">
          <h2 className="text-base font-semibold text-foreground">Add funds</h2>
          <p className="mt-0.5 text-sm text-theme-gray">
            Pick a pack. Bigger packs come with bonus balance.
          </p>

          <div role="radiogroup" aria-label="Deposit pack" className="mt-4 grid gap-3 sm:grid-cols-3">
            {packs.map((p) => {
              const active = selectedPack === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setSelectedPack(p.id)}
                  className={`relative rounded-xl border p-4 text-left transition ${
                    active
                      ? "border-theme/40 bg-theme/10"
                      : "border-theme-border hover:border-theme/30 hover:bg-theme/5"
                  }`}
                >
                  {p.popular && (
                    <span className="absolute -top-2.5 right-3 rounded-full bg-theme px-2.5 py-0.5 text-[11px] font-medium text-white">
                      Popular
                    </span>
                  )}
                  <p className={`text-sm font-medium ${active ? "text-theme" : "text-theme-gray"}`}>
                    {p.name}
                  </p>
                  <p className="mt-1 text-2xl font-bold text-foreground">${p.price}</p>
                  <p className="mt-1 text-xs text-theme-gray">
                    {p.bonus > 0 ? `+ $${p.bonus} bonus` : "No bonus"}
                  </p>
                  <p className="mt-2 text-xs text-theme-gray">{p.note}</p>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-theme to-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-md shadow-theme/30 transition hover:opacity-90"
          >
            <CreditCard className="size-4" />
            Pay ${pack.price} and get {money(pack.price + pack.bonus)}
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-theme-gray">
            <Lock className="size-3.5" />
            Secure payment powered by Stripe
          </p>
        </section>
      </div>

      {/* Pricing */}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* How pricing works */}
        <section className="rounded-2xl border border-theme-border bg-white p-5 md:p-6">
          <h2 className="text-base font-semibold text-foreground">How pricing works</h2>
          <p className="mt-0.5 text-sm text-theme-gray">
            The charge depends on how long your text is.
          </p>

          <ul className="mt-4 space-y-3 text-sm">
            {[
              `${money(RATE_PER_1000_CHARS)} for every 1,000 characters of text.`,
              `Minimum charge of ${money(MIN_CHARGE)} per voice, even for very short text.`,
              `Up to ${MAX_CHARS.toLocaleString()} characters per voice. For longer scripts, split them into parts.`,
              "Male, Female and Child voices cost the same. Cartoon voices cost 1.5x.",
              "Tone and language do not change the price.",
              "The cost is taken from your balance only after the voice is created.",
            ].map((line) => (
              <li key={line} className="flex items-start gap-3 text-theme-gray">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-theme/10 text-theme">
                  <Check className="size-3.5" />
                </span>
                {line}
              </li>
            ))}
          </ul>

          {/* Examples table */}
          <div className="mt-6 overflow-x-auto rounded-xl border border-theme-border">
            <table className="w-full min-w-[420px] text-left text-sm">
              <thead className="bg-theme-border/30 text-xs text-theme-gray">
                <tr>
                  <th className="px-4 py-2.5 font-medium">Text length</th>
                  <th className="px-4 py-2.5 font-medium">Audio length</th>
                  <th className="px-4 py-2.5 font-medium">Standard</th>
                  <th className="px-4 py-2.5 font-medium">Cartoon</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-theme-border">
                {examples.map((n) => (
                  <tr key={n}>
                    <td className="px-4 py-3 font-medium text-foreground">
                      {n.toLocaleString()} chars
                    </td>
                    <td className="px-4 py-3 text-theme-gray">about {formatDuration(n)}</td>
                    <td className="px-4 py-3 text-foreground">{money(calcCost(n, 1))}</td>
                    <td className="px-4 py-3 text-foreground">{money(calcCost(n, 1.5))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Calculator */}
        <section className="rounded-2xl border border-theme-border bg-white p-5 md:p-6 lg:self-start">
          <div className="flex items-center gap-2">
            <Calculator className="size-5 text-theme" />
            <h2 className="text-base font-semibold text-foreground">Cost calculator</h2>
          </div>
          <p className="mt-0.5 text-sm text-theme-gray">
            Move the slider to see what a voice would cost.
          </p>

          <div className="mt-5">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="chars" className="font-medium text-foreground">
                Text length
              </label>
              <span className="text-theme-gray">{chars.toLocaleString()} characters</span>
            </div>
            <input
              id="chars"
              type="range"
              min={50}
              max={MAX_CHARS}
              step={50}
              value={chars}
              onChange={(e) => setChars(Number(e.target.value))}
              className="mt-3 w-full accent-theme"
            />
            <div className="mt-1 flex justify-between text-xs text-theme-gray">
              <span>50</span>
              <span>{MAX_CHARS.toLocaleString()}</span>
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="calc-type" className="text-sm font-medium text-foreground">
              Voice type
            </label>
            <select
              id="calc-type"
              value={calcType}
              onChange={(e) => setCalcType(e.target.value)}
              className="mt-2 w-full rounded-xl border border-theme-border bg-white px-4 py-2.5 text-sm text-foreground outline-none transition focus:border-theme focus:ring-2 focus:ring-theme/20"
            >
              {multipliers.map((m) => (
                <option key={m.value} value={m.value}>
                  {m.label}
                  {m.x !== 1 ? ` (${m.x}x)` : ""}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-6 rounded-xl bg-theme/10 p-4">
            <div className="flex items-end justify-between">
              <div>
                <p className="text-xs text-theme-gray">Estimated charge</p>
                <p className="mt-1 text-3xl font-bold text-theme">{money(estCost)}</p>
              </div>
              <p className="inline-flex items-center gap-1.5 text-sm text-theme-gray">
                <Clock className="size-4" />
                about {formatDuration(chars)}
              </p>
            </div>
          </div>

          <p className="mt-4 flex items-start gap-2 text-xs text-theme-gray">
            <Info className="mt-0.5 size-4 shrink-0" />
            Audio length is an estimate. The final charge is based on the number of characters you submit.
          </p>
        </section>
      </div>
    </div>
  );
}

export default Subscriptions;