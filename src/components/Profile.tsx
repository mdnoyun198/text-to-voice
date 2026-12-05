"use client";

import { useState } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Check,
  CreditCard,
  Lock,
  Mail,
  Pencil,
  UserRound,
  Wallet,
  X,
} from "lucide-react";

// Hardcoded for now – will come from backend later
const initialUser = {
  name: "mdnoyun",
  email: "mdnoyun198@gmail.com",
  joined: "December 2026",
  plan: "Free",
  balance: 12.5,
  totalDeposited: 40,
  totalSpent: 27.5,
};

const transactions = [
  { id: 1, title: "Deposit", date: "Dec 3, 2026", amount: 20, type: "in" },
  { id: 2, title: "Voice created", date: "Dec 2, 2026", amount: 1.5, type: "out" },
  { id: 3, title: "Voice created", date: "Dec 1, 2026", amount: 0.8, type: "out" },
  { id: 4, title: "Deposit", date: "Nov 28, 2026", amount: 20, type: "in" },
];

const presets = [5, 10, 25, 50, 100];

const money = (n: number) => `$${n.toFixed(2)}`;

function Profile() {
  const [user, setUser] = useState(initialUser);

  // Edit details
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);

  // Deposit
  const [amount, setAmount] = useState<number | "">(10);

  const saveDetails = () => {
    setUser((u) => ({ ...u, name: name.trim() || u.name, email: email.trim() || u.email }));
    setEditing(false);
  };

  const cancelEdit = () => {
    setName(user.name);
    setEmail(user.email);
    setEditing(false);
  };

  const validAmount = typeof amount === "number" && amount >= 1;

  const inputClass =
    "mt-2 w-full rounded-xl border border-theme-border bg-white px-4 py-2.5 text-sm text-foreground outline-none transition placeholder:text-theme-gray/60 focus:border-theme focus:ring-2 focus:ring-theme/20 disabled:bg-theme-border/30 disabled:text-theme-gray";

  return (
    <div className="mx-auto w-full max-w-6xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">Profile</h1>
        <p className="mt-1 text-sm text-theme-gray md:text-base">
          Manage your account details and balance.
        </p>
      </div>

      {/* Profile summary */}
      <section className="flex flex-col gap-5 rounded-2xl border border-theme-border bg-white p-5 sm:flex-row sm:items-center md:p-6">
        <div className="relative w-fit">
          <div className="flex size-20 items-center justify-center rounded-2xl bg-gradient-to-br from-theme to-indigo-600 text-3xl font-semibold text-white">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <span className="absolute -bottom-1 -right-1 size-4 rounded-full border-2 border-white bg-emerald-500" />
        </div>

        <div className="min-w-0 flex-1">
          <h2 className="truncate text-xl font-bold text-foreground">{user.name}</h2>
          <p className="mt-0.5 flex items-center gap-2 truncate text-sm text-theme-gray">
            <Mail className="size-4 shrink-0" />
            <span className="truncate">{user.email}</span>
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-3 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-theme/20 bg-theme/10 px-3 py-1 font-medium text-theme">
              {user.plan} plan
            </span>
            <span className="inline-flex items-center gap-1.5 text-theme-gray">
              <CalendarDays className="size-4" />
              Joined {user.joined}
            </span>
          </div>
        </div>
      </section>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
        {/* Left column */}
        <div className="flex flex-col gap-6">
          {/* Account details (editable) */}
          <section className="rounded-2xl border border-theme-border bg-white p-5 md:p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-foreground">Account details</h2>
                <p className="mt-0.5 text-sm text-theme-gray">
                  Update your name and email.
                </p>
              </div>

              {!editing && (
                <button
                  type="button"
                  onClick={() => setEditing(true)}
                  className="inline-flex items-center gap-2 rounded-lg border border-theme-border px-3 py-2 text-xs font-medium text-theme-gray transition hover:bg-theme/10 hover:text-theme"
                >
                  <Pencil className="size-4" />
                  Edit
                </button>
              )}
            </div>

            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Name
                </label>
                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-3.5 top-1/2 mt-1 size-4 -translate-y-1/2 text-theme-gray" />
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={!editing}
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 mt-1 size-4 -translate-y-1/2 text-theme-gray" />
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={!editing}
                    className={`${inputClass} pl-10`}
                  />
                </div>
              </div>
            </div>

            {editing && (
              <div className="mt-5 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={cancelEdit}
                  className="inline-flex items-center gap-2 rounded-xl border border-theme-border px-4 py-2.5 text-sm font-medium text-theme-gray transition hover:bg-theme-border/40"
                >
                  <X className="size-4" />
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={saveDetails}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-theme to-indigo-600 px-5 py-2.5 text-sm font-medium text-white shadow-md shadow-theme/30 transition hover:opacity-90"
                >
                  <Check className="size-4" />
                  Save changes
                </button>
              </div>
            )}
          </section>

          {/* Transactions */}
          <section className="rounded-2xl border border-theme-border bg-white p-5 md:p-6">
            <h2 className="text-base font-semibold text-foreground">Recent activity</h2>
            <p className="mt-0.5 text-sm text-theme-gray">Your latest deposits and usage.</p>

            <ul className="mt-4 divide-y divide-theme-border">
              {transactions.map((t) => {
                const isIn = t.type === "in";
                return (
                  <li key={t.id} className="flex items-center gap-4 py-3.5">
                    <span
                      className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${
                        isIn ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
                      }`}
                    >
                      {isIn ? (
                        <ArrowDownLeft className="size-5" />
                      ) : (
                        <ArrowUpRight className="size-5" />
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-foreground">{t.title}</p>
                      <p className="text-xs text-theme-gray">{t.date}</p>
                    </div>
                    <span
                      className={`text-sm font-semibold ${
                        isIn ? "text-emerald-600" : "text-foreground"
                      }`}
                    >
                      {isIn ? "+" : "-"}
                      {money(t.amount)}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        {/* Right column: balance + deposit */}
        <div className="flex flex-col gap-6 lg:sticky lg:top-24 lg:self-start">
          {/* Balance */}
          <section className="rounded-2xl bg-gradient-to-br from-theme to-indigo-700 p-5 text-white shadow-lg shadow-theme/30 md:p-6">
            <div className="flex items-center gap-2 text-sm text-white/80">
              <Wallet className="size-4" />
              Available balance
            </div>
            <p className="mt-2 text-4xl font-bold">{money(user.balance)}</p>

            <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/20 pt-4 text-sm">
              <div>
                <p className="text-white/70">Total deposited</p>
                <p className="mt-0.5 font-semibold">{money(user.totalDeposited)}</p>
              </div>
              <div>
                <p className="text-white/70">Total spent</p>
                <p className="mt-0.5 font-semibold">{money(user.totalSpent)}</p>
              </div>
            </div>
          </section>

          {/* Deposit */}
          <section className="rounded-2xl border border-theme-border bg-white p-5 md:p-6">
            <h2 className="text-base font-semibold text-foreground">Add funds</h2>
            <p className="mt-0.5 text-sm text-theme-gray">Choose an amount to deposit.</p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {presets.map((p) => {
                const active = amount === p;
                return (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setAmount(p)}
                    className={`rounded-xl border py-2.5 text-sm font-medium transition ${
                      active
                        ? "border-theme/30 bg-theme/10 text-theme"
                        : "border-theme-border text-theme-gray hover:border-theme/30 hover:bg-theme/5 hover:text-theme"
                    }`}
                  >
                    ${p}
                  </button>
                );
              })}
            </div>

            <label htmlFor="amount" className="mt-4 block text-sm font-medium text-foreground">
              Custom amount
            </label>
            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 mt-1 -translate-y-1/2 text-sm text-theme-gray">
                $
              </span>
              <input
                id="amount"
                type="number"
                min={1}
                step="1"
                inputMode="decimal"
                value={amount}
                onChange={(e) =>
                  setAmount(e.target.value === "" ? "" : Number(e.target.value))
                }
                placeholder="Enter amount"
                className={`${inputClass} pl-8`}
              />
            </div>
            <p className="mt-1.5 text-xs text-theme-gray">Minimum deposit is $1.</p>

            <button
              type="button"
              disabled={!validAmount}
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-theme to-indigo-600 px-5 py-3 text-sm font-medium text-white shadow-md shadow-theme/30 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
            >
              <CreditCard className="size-4" />
              {validAmount ? `Pay ${money(amount as number)}` : "Pay"}
            </button>

            <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-theme-gray">
              <Lock className="size-3.5" />
              Secure payment powered by Stripe
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default Profile;