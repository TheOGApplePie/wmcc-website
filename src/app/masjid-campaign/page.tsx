import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CognitoForm from "../../components/cognitoForm";

export const metadata: Metadata = {
  title: "Masjid Campaign",
  description: "Support the Waterdown Muslim Community Centre’s Masjid Campaign.",
};

export default function MasjidCampaign() {
  const formId = process.env.MASJID_CAMPAIGN_FORM_ID?.trim();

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
        {formId ? (
          <CognitoForm formId={formId} />
        ) : (
          <p className="text-center">
            The campaign form is currently unavailable.{" "}
            <Link className="underline" href="/contact">Contact WMCC</Link> to get involved.
          </p>
        )}
      </div>
    </main>
  );
}
