import { portfolio } from "@/content/portfolio";

export function StudioHighlights() {
  return (
    <dl className="sec-mid grid grid-cols-2 border-y border-white/10 text-center md:grid-cols-4">
      {[
        ["Studio", "Aurora"],
        ["Tattoo artists", "2"],
        ["Portfolio photos", portfolio.length],
        ["Quote currency", "CAD"],
      ].map(([label, value]) => (
        <div key={label} className="flex flex-col-reverse items-center border-white/10 px-2 py-6 not-last:border-r sm:py-9">
          <dt className="mt-1 text-xs font-semibold tracking-wider text-white/75 uppercase">{label}</dt>
          <dd className="font-display gradient-text text-3xl font-bold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
