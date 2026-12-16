import type { Metadata } from "next";
import Image from "next/image";
import CognitoForm from "../../components/cognitoForm";

export const metadata: Metadata = {
  title: "Masjid Campaign",
  description: "Support the Waterdown Muslim Community Centre’s Masjid Campaign.",
};

export default function MasjidCampaign() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-8 sm:px-8 sm:py-12">
      <div className="relative isolate flex min-h-56 items-end overflow-hidden rounded-2xl bg-slate-900 p-6 sm:min-h-80 sm:p-10">
        <Image
          src="/community-dua.jpg"
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 960px"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 to-transparent" />
        <h1 className="text-4xl font-bold text-white sm:text-5xl">Masjid Campaign</h1>
      </div>
      <div className="mx-auto mt-8 max-w-3xl">
        <div className="mb-8 space-y-5 text-lg leading-relaxed">
          <p>Assalamualaikum wa rahmatullahi wa barakatuhu.</p>
          <p>
            WMCC invites you to an exclusive community presentation on our Masjid
            campaign. Join us to learn about our vision, latest progress, and
            plans for a permanent home for Waterdown&apos;s Muslims. You will also
            have the opportunity to meet the organizing team and get your
            questions answered.
          </p>
          <p>
            <strong>
              Please note: Registration is limited to 1 person per household.
            </strong>
          </p>
        </div>
        <CognitoForm formId="16" />
      </div>
    </main>
  );
}
