"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { cad, type Campaign } from "../../../lib/fundraising/model";
import { localRepository, storageKey } from "../../../lib/fundraising/local";
import FundraisingCampaignBanner from "../../../components/fundraising/FundraisingCampaignBanner";
import Editor from "./Editor";

export default function Prototype({ admin = false }: { admin?: boolean }) {
  const [rows, setRows] = useState<Campaign[]>();
  const [editing, setEditing] = useState<Campaign>();
  const [message, setMessage] = useState("");
  useEffect(() => {
    async function load() {
      try {
        setRows(await localRepository(window.localStorage).getCampaigns());
      } catch {
        setMessage(
          "Cannot load demo data. Check browser storage or remove the " +
            storageKey +
            " entry.",
        );
      }
    }
    function sync(e: StorageEvent) {
      if (e.key === storageKey || e.key === null) void load();
    }
    void load();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);
  const selected =
    rows?.find(
      (c) =>
        c.slug === new URLSearchParams(window.location.search).get("campaign"),
    ) ?? rows?.[0];
  return (
    <main className="min-h-screen bg-[#f6f4ef] px-4 py-8 text-[#15201c] [overflow-wrap:anywhere]">
      <div className="mx-auto max-w-6xl space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="rounded-lg bg-[#fbf0da] px-3 py-2 text-sm font-semibold">
            Local demo · Unverified fundraising amounts
          </p>
          <Link
            className="font-semibold text-[#0b6359] underline"
            href={admin ? "/dev/fundraising" : "/dev/fundraising/admin"}
          >
            {admin ? "Public preview" : "Manage campaigns"}
          </Link>
        </div>
        <p role="status">{message}</p>
        {!rows ? null : !admin ? (
          selected?.status === "published" ? (
            <div className="mx-auto max-w-[560px]">
              {selected.template === "minaret-thermometer" && (
                <>
                  <h1 className="text-2xl font-bold">{selected.title}</h1>
                  <p className="mb-4">{selected.description}</p>
                </>
              )}
              <FundraisingCampaignBanner campaign={selected} />
            </div>
          ) : (
            <p>This campaign is unpublished.</p>
          )
        ) : (
          <>
            <h1 className="text-3xl font-bold">Fundraising campaigns</h1>
            {rows.map((c) => (
              <section
                key={c.id}
                className="flex flex-wrap items-center gap-5 rounded-2xl border border-[#e7e3da] bg-white p-5"
              >
                <div className="mr-auto">
                  <h2 className="text-xl font-semibold">{c.title}</h2>
                  <span className="rounded bg-[#e4f2ef] px-2 py-1 text-sm capitalize text-[#0b6359]">
                    {c.status}
                  </span>
                </div>
                <p>
                  {cad(c.raisedAmount)} raised of {cad(c.goalAmount)} ·{" "}
                  {+((100 * c.raisedAmount) / c.goalAmount).toFixed(2)}%
                </p>
                <Link
                  className="text-[#0b6359] underline"
                  href={
                    "/dev/fundraising?campaign=" + encodeURIComponent(c.slug)
                  }
                >
                  Preview
                </Link>
                <button
                  className="rounded-lg bg-[#0b6359] px-5 py-2 text-white"
                  onClick={() => {
                    setEditing(c);
                    setMessage("");
                  }}
                >
                  Edit
                </button>
              </section>
            ))}
            {editing && (
              <Editor
                key={editing.id}
                initial={editing}
                onSave={async (draft) => {
                  const saved = await localRepository(
                    window.localStorage,
                  ).updateCampaign(draft);
                  setRows(rows.map((c) => (c.id === saved.id ? saved : c)));
                  setEditing(undefined);
                  setMessage("Saved in this browser.");
                }}
                close={() => setEditing(undefined)}
              />
            )}
          </>
        )}
      </div>
    </main>
  );
}
