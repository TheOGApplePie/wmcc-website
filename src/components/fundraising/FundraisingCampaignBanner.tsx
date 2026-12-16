import {
  cad,
  progress,
  reached,
  type Campaign,
} from "../../lib/fundraising/model";
import MinaretThermometer from "./MinaretThermometer";

function StandardBanner({ campaign: c }: { campaign: Campaign }) {
  return (
    <section className="rounded-2xl bg-[#103d33] p-6 text-white">
      <h2 className="text-2xl font-bold">{c.title}</h2>
      <p>{c.description}</p>
      <p className="mt-6 text-xl">
        {cad(c.raisedAmount)} of {cad(c.goalAmount)}
      </p>
      <progress
        className="my-4 w-full accent-yellow-400"
        aria-label="Campaign progress"
        value={progress(c.raisedAmount, c.goalAmount)}
        max={1}
      />
      <ol>
        {c.milestones.map((m) => (
          <li key={m.id}>
            {m.label} ·{" "}
            {reached(c.raisedAmount, m.amount) ? "Reached" : "Pending"}
          </li>
        ))}
      </ol>
    </section>
  );
}
export const templates = {
  "minaret-thermometer": MinaretThermometer,
  standard: StandardBanner,
};
export default function FundraisingCampaignBanner({
  campaign,
}: {
  campaign: Campaign;
}) {
  const Banner = templates[campaign.template];
  return <Banner campaign={campaign} />;
}
