import type { Metadata } from "next";
import Image from "next/image";
import banner from "../../../public/community-dua.jpg";
import CTALink from "../../components/CTALink";
import CognitoForm from "../../components/cognitoForm";

export const metadata: Metadata = {
  title: "Masjid Campaign",
  description: "Support the Waterdown Muslim Community Centre’s Masjid Campaign.",
};

export default function MasjidCampaign() {
  return (
    <main className="mx-auto grid max-w-3xl items-start gap-8 px-4 py-8 sm:px-8 sm:py-12 lg:max-w-7xl lg:grid-cols-[2fr_3fr] lg:gap-x-12">
      <Image
        src={banner}
        alt=""
        priority
        sizes="(min-width: 1280px) 468px, (min-width: 1024px) 38vw, (min-width: 768px) 704px, 100vw"
        className="h-auto w-full rounded-2xl"
      />
      <div className="min-w-0">
        <h1 className="mb-6 text-4xl font-bold sm:text-5xl">Masjid Campaign</h1>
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
          <CTALink
            href="https://app.irm.io/wmcc.ca/masjid"
            className="block text-center"
          >
            Donate to the Masjid Campaign
          </CTALink>
        </div>
        <CognitoForm formId="16" />
      </div>
    </main>
  );
}
