import Link from "next/link";
import { ArrowRight } from "lucide-react";


type Props = {
  name: string;
  deposit: string;
  rate: string;
  proRate: string;
  note: string;
  badge: string;
  featured?: boolean;
};

function PricingCard({ name, deposit, rate, proRate, note, badge, featured }: Props) {
  return (
    <div
      className={`flex w-full flex-col justify-between gap-6 rounded-2xl border p-6 sm:flex-row sm:items-center sm:gap-10 md:flex-1 md:flex-col md:items-stretch md:gap-6 ${
        featured ? "border-theme shadow-lg" : "border-theme-border"
      }`}
    >
      <div className="flex flex-col gap-4 sm:flex-1 md:flex-none">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-lg font-semibold">{name}</h3>
          <span
            className={`rounded-full border px-2.5 py-1 text-xs font-medium ${
              featured ? "border-theme bg-theme text-white" : "border-theme-border text-theme"
            }`}
          >
            {badge}
          </span>
        </div>

        <div>
          <span className="text-4xl font-bold">{deposit}</span>
          <span className="ml-2 text-xs text-theme-gray sm:text-sm">wallet deposit</span>
        </div>

        <p className="text-sm text-theme-gray">{note}</p>
      </div>

      <div className="flex flex-col gap-6 sm:flex-1 md:flex-none">
        <div className="flex flex-col gap-3 border-t border-theme-border pt-4 text-sm sm:border-t-0 sm:pt-0 md:border-t md:pt-4">
          <div className="flex items-center justify-between gap-2 md:flex-col md:items-start md:gap-0.5 lg:flex-row lg:items-center lg:justify-between lg:gap-2">
            <span className="text-theme-gray">Standard Voice</span>
            <span className="font-semibold">{rate}</span>
          </div>
          <div className="flex items-center justify-between gap-2 md:flex-col md:items-start md:gap-0.5 lg:flex-row lg:items-center lg:justify-between lg:gap-2">
            <span className="text-theme-gray">Studio / Pro Tone</span>
            <span className="font-semibold">{proRate}</span>
          </div>
          <div className="flex items-center justify-between gap-2 md:flex-col md:items-start md:gap-0.5 lg:flex-row lg:items-center lg:justify-between lg:gap-2">
            <span className="text-theme-gray">Balance Deduction</span>
            <span className="font-medium text-theme">Per voice generated</span>
          </div>
        </div>

        <Link
          href="/create-voice"
          className="flex items-center justify-center gap-2 rounded-2xl bg-linear-to-r from-theme to-indigo-600 px-5 py-3 text-sm font-semibold text-background hover:opacity-90"
        >
          Deposit {deposit}
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </div>
  );
}

export default PricingCard;