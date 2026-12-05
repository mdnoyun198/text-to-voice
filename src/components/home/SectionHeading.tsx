
type Props = {
  eyebrow: string;
  title: string;
  text: string;
};

function SectionHeading({ eyebrow, title, text }: Props) {
  return (
    <div className="flex max-w-2xl flex-col gap-2">
      <span className="text-xs font-medium text-theme sm:text-sm">{eyebrow}</span>
      <h2 className="text-balance text-3xl font-bold">{title}</h2>
      <p className="text-sm text-theme-gray sm:text-base">{text}</p>
    </div>
  );
}

export default SectionHeading;