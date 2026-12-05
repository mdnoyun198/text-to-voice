import type { ReactNode } from "react";

type Props = {
  icon: ReactNode;
  title: string;
  text: string;
};

function FeatureCard({ icon, title, text }: Props) {
  return (
    <div className="flex w-full flex-row items-start gap-4 rounded-2xl border border-theme-border p-5 sm:gap-5 sm:p-6 md:flex-1 md:flex-col">
      <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-theme/10 text-theme">
        {icon}
      </div>

      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-theme-gray">{text}</p>
      </div>
    </div>
  );
}

export default FeatureCard;