import { z } from "zod";

const money = z.number().nonnegative().max(999999999999.99).multipleOf(0.01);
export const campaignSchema = z
  .object({
    id: z.string().min(1),
    slug: z.string().min(1),
    title: z.string().trim().min(1).max(120),
    description: z.string().max(2000),
    currency: z.literal("CAD"),
    goalAmount: money.positive(),
    raisedAmount: money,
    status: z.enum(["published", "draft"]),
    template: z.enum(["minaret-thermometer", "standard"]),
    milestones: z.array(
      z.object({
        id: z.string().trim().min(1),
        order: z.number().int().positive(),
        amount: money.positive(),
        label: z.string().trim().min(1).max(24),
      }),
    ),
    updatedAt: z.iso.datetime(),
  })
  .superRefine((c, ctx) => {
    const error = (message: string) =>
      ctx.addIssue({ code: "custom", message });
    const ms = c.milestones;
    if (new Set(ms.map((m) => m.id)).size !== ms.length)
      error("Milestone IDs must be unique.");
    if (
      ms.some(
        (m, i) =>
          m.order !== i + 1 ||
          m.amount > c.goalAmount ||
          (i > 0 && m.amount <= ms[i - 1].amount),
      )
    )
      error("Enter increasing milestones up to the goal.");
    if (
      c.template === "minaret-thermometer" &&
      (ms.length !== 3 || ms[2].amount !== c.goalAmount)
    )
      error("The poster needs three milestones ending at the goal.");
  });
export type Campaign = z.infer<typeof campaignSchema>;
export type Milestone = Campaign["milestones"][number];
export function progress(amount: number, goal: number) {
  return Number.isFinite(goal) && goal > 0 && Number.isFinite(amount)
    ? Math.min(1, Math.max(0, amount / goal))
    : 0;
}
export function reached(amount: number, threshold: number) {
  return amount >= threshold;
}
const formatter = new Intl.NumberFormat("en-CA", {
  style: "currency",
  currency: "CAD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});
export function cad(value: number) {
  return formatter.format(value);
}
