import { useState } from "react";
import {
  cad,
  campaignSchema,
  type Campaign,
  type Milestone,
} from "../../../lib/fundraising/model";
import FundraisingCampaignBanner from "../../../components/fundraising/FundraisingCampaignBanner";

function Amount({
  label,
  value,
  change,
}: {
  label: string;
  value: number;
  change: (n: number) => void;
}) {
  return (
    <label>
      {label}
      <input
        type="number"
        min={0}
        required
        step="0.01"
        value={Number.isFinite(value) ? value : ""}
        onChange={(e) => change(e.target.valueAsNumber)}
      />
    </label>
  );
}

export default function Editor({
  initial,
  onSave,
  close,
}: {
  initial: Campaign;
  onSave: (c: Campaign) => Promise<void>;
  close: () => void;
}) {
  const [draft, setDraft] = useState(initial);
  const [preview, setPreview] = useState(initial);
  const [error, setError] = useState("");
  const poster = draft.template === "minaret-thermometer";
  function update(fields: Partial<Campaign>) {
    const next = { ...draft, ...fields };
    setDraft(next);
    const result = campaignSchema.safeParse(next);
    if (result.success) {
      setPreview(result.data);
      setError("");
    } else setError(result.error.issues[0].message);
  }
  function milestone(index: number, patch: Partial<Milestone>) {
    update({
      milestones: draft.milestones.map((m, i) =>
        i === index ? { ...m, ...patch } : m,
      ),
    });
  }
  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <form
        className="grid min-w-0 gap-4 rounded-2xl border bg-white p-5 [&_label]:grid [&_label]:min-w-0 [&_label]:gap-1 [&_label]:text-sm [&_input]:w-full [&_input]:rounded-lg [&_input]:border [&_input]:p-2 [&_select]:rounded-lg [&_select]:border [&_select]:p-2"
        onSubmit={async (e) => {
          e.preventDefault();
          const checked = campaignSchema.safeParse(draft);
          if (!checked.success) return;
          try {
            await onSave(checked.data);
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Could not save changes.",
            );
          }
        }}
      >
        <h2 className="text-xl font-bold">Edit campaign</h2>
        <label>
          Title
          <input
            required
            value={draft.title}
            onChange={(e) => update({ title: e.target.value })}
          />
        </label>
        <label>
          Description
          <textarea
            className="rounded-lg border p-2"
            value={draft.description}
            onChange={(e) => update({ description: e.target.value })}
          />
        </label>
        <div className="grid grid-cols-2 gap-3">
          <Amount
            label="Goal (CAD)"
            value={draft.goalAmount}
            change={(goalAmount) => update({ goalAmount })}
          />
          <Amount
            label="Amount raised (CAD)"
            value={draft.raisedAmount}
            change={(raisedAmount) => update({ raisedAmount })}
          />
          <label>
            Status
            <select
              value={draft.status}
              onChange={(e) =>
                update({ status: e.target.value as Campaign["status"] })
              }
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </label>
          <label>
            Template
            <select
              value={draft.template}
              onChange={(e) =>
                update({ template: e.target.value as Campaign["template"] })
              }
            >
              <option value="minaret-thermometer">Minaret</option>
              <option value="standard">Standard</option>
            </select>
          </label>
        </div>
        <h3 className="font-bold">Milestones</h3>
        {poster && (
          <p className="text-sm">
            The artwork has three dated markers. Set the last amount to the
            goal.
          </p>
        )}
        {draft.milestones.map((m, i) => (
          <div key={m.id} className="grid grid-cols-2 gap-3">
            <Amount
              label={"Milestone " + (i + 1) + " (CAD)"}
              value={m.amount}
              change={(amount) =>
                milestone(i, {
                  amount,
                  label: Number.isFinite(amount) ? cad(amount) : "",
                })
              }
            />
            <label>
              Label {i + 1}
              <input
                required
                value={m.label}
                onChange={(e) => milestone(i, { label: e.target.value })}
              />
            </label>
            <button
              type="button"
              className="text-left text-sm text-red-800"
              onClick={() =>
                update({
                  milestones: draft.milestones
                    .filter((item) => item.id !== m.id)
                    .map((item, j) => ({ ...item, order: j + 1 })),
                })
              }
            >
              Remove {i + 1}
            </button>
          </div>
        ))}
        <button
          type="button"
          className="text-left font-semibold text-[#0b6359]"
          onClick={() =>
            update({
              milestones: [
                ...draft.milestones,
                {
                  id: crypto.randomUUID(),
                  order: draft.milestones.length + 1,
                  amount: draft.goalAmount,
                  label: cad(draft.goalAmount),
                },
              ],
            })
          }
        >
          + Add milestone
        </button>
        {error && (
          <p role="alert" className="text-red-800">
            {error}
          </p>
        )}
        <div className="flex gap-4">
          <button
            disabled={!campaignSchema.safeParse(draft).success}
            className="rounded-lg bg-[#0b6359] px-4 py-2 text-white disabled:opacity-50"
          >
            Save changes
          </button>
          <button type="button" onClick={close}>
            Cancel
          </button>
        </div>
      </form>
      <aside className="min-w-0">
        <h2 className="mb-3 font-semibold">
          Live preview {error && "· Last valid values"}
        </h2>
        <FundraisingCampaignBanner campaign={preview} />
      </aside>
    </div>
  );
}
