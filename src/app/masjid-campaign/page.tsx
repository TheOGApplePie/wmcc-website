import type { Metadata } from "next";
import Image from "next/image";
import banner from "../../../public/community-dua.jpg";
import CognitoForm from "../../components/cognitoForm";
import { SITE_ORIGIN } from "../../lib/site";

const title = "Masjid Campaign – A Permanent Home for Waterdown's Muslims";

const description =
  "Join the Waterdown Muslim Community Centre's Masjid Campaign. Learn about our vision for a permanent home for Waterdown's Muslims and register for our community presentation.";

const canonical = `${SITE_ORIGIN}/masjid-campaign`;

const socialImage = `${SITE_ORIGIN}/masjid-campaign-og.jpg`;

export const metadata: Metadata = {
  title,
  description,

  alternates: {
    canonical,
  },

  openGraph: {
    type: "website",
    locale: "en_CA",
    siteName: "Waterdown Muslim Community Centre",
    url: canonical,
    title: `${title} | WMCC`,
    description,
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "WMCC Masjid Campaign – A permanent home for Waterdown's Muslims",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${title} | WMCC`,
    description,
    images: [socialImage],
  },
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
        <h1 className="text-4xl font-bold sm:text-5xl">WMCC Masjid Campaign</h1>
        <h2 className="mb-6 text-lg sm:text-2xl">
          A Centre of Excellence for Our Future. A Permanent Home for Our
          Community
        </h2>
        <div className="mb-8 space-y-5 text-lg leading-relaxed">
          <p>Assalamualaikum wa rahmatullahi wa barakatuhu.</p>
          <p>
            WMCC invites you to an exclusive community presentation on our
            Masjid campaign. Join us to learn about our vision, latest progress,
            and plans for a permanent home for Waterdown&apos;s Muslims. You
            will also have the opportunity to meet the organizing team and get
            your questions answered.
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
