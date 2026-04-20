import { useState } from "react";
import Button from "../ui/Button";

const initialForm = {
  type: "deposit",
  category: "coins",
  itemName: "",
  quantity: "",
  memberName: "",
  note: "",
};

export default function TreasuryManager({ onSubmit }) {
  const [form, setForm] = useState(initialForm);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const quantityNumber = Number(form.quantity);

    if (!form.itemName || !form.memberName || !quantityNumber) return;

    onSubmit({
      ...form,
      quantity: quantityNumber,
    });

    setForm(initialForm);
  }

  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Treasury Actions</p>
      <h3 className="mt-2 text-xl font-bold">Record a transaction</h3>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
        <div className="grid gap-4 md:grid-cols-2">
          <select
            value={form.type}
            onChange={(e) => updateField("type", e.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
          >
            <option value="deposit">deposit</option>
            <option value="withdrawal">withdrawal</option>
          </select>

          <select
            value={form.category}
            onChange={(e) => updateField("category", e.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
          >
            <option value="coins">coins</option>
            <option value="materials">materials</option>
            <option value="relics">relics</option>
          </select>
        </div>

        <input
          value={form.itemName}
          onChange={(e) => updateField("itemName", e.target.value)}
          placeholder="Item or transaction name"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none"
        />

        <div className="grid gap-4 md:grid-cols-2">
          <input
            value={form.quantity}
            onChange={(e) => updateField("quantity", e.target.value)}
            placeholder="Quantity"
            type="number"
            min="1"
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none"
          />

          <input
            value={form.memberName}
            onChange={(e) => updateField("memberName", e.target.value)}
            placeholder="Member name"
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none"
          />
        </div>

        <textarea
          value={form.note}
          onChange={(e) => updateField("note", e.target.value)}
          placeholder="Add a note"
          rows={3}
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none"
        />

        <div>
          <Button type="submit">Save Transaction</Button>
        </div>
      </form>
    </div>
  );
}