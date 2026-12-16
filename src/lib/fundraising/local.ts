import { cad, campaignSchema, type Campaign } from "./model";
export interface FundraisingRepository {
  getCampaigns(): Promise<Campaign[]>;
  getCampaign(id: string): Promise<Campaign | null>;
  updateCampaign(campaign: Campaign): Promise<Campaign>;
}
const seed: Campaign[] = [
  {
    id: "wmcc-masjid-phase-1",
    slug: "masjid-phase-1",
    title: "WMCC Masjid Phase 1",
    description: "",
    goalAmount: 1000000,
    raisedAmount: 425000,
    currency: "CAD",
    status: "published",
    template: "minaret-thermometer",
    milestones: [300000, 600000, 1000000].map((amount, i) => ({
      id: "milestone-" + (i + 1),
      amount,
      label: cad(amount),
      order: i + 1,
    })),
    updatedAt: "2026-12-15T00:00:00.000Z",
  },
];
export const storageKey = "wmcc:fundraising:demo:v1";
export function localRepository(
  storage: Pick<Storage, "getItem" | "setItem">,
): FundraisingRepository {
  function read() {
    const raw = storage.getItem(storageKey);
    return campaignSchema.array().parse(raw === null ? seed : JSON.parse(raw));
  }
  return {
    async getCampaigns() {
      return read();
    },
    async getCampaign(id) {
      return read().find((c) => c.id === id) ?? null;
    },
    async updateCampaign(input) {
      const all = read();
      const index = all.findIndex((c) => c.id === input.id);
      if (index < 0) throw new Error("Unknown campaign.");
      if (input.updatedAt !== all[index].updatedAt)
        throw new Error(
          "This campaign changed in another tab. Reload before saving.",
        );
      const saved = campaignSchema.parse({
        ...input,
        updatedAt: new Date().toISOString(),
      });
      all[index] = saved;
      storage.setItem(storageKey, JSON.stringify(all));
      return saved;
    },
  };
}
