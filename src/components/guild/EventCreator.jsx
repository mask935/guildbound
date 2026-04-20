import { useState } from "react";
import Button from "../ui/Button";

const initialForm = {
  title: "",
  description: "",
  date: "",
  time: "",
  type: "raid",
};

export default function EventCreator({ onSubmit }) {
  const [form, setForm] = useState(initialForm);

  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title || !form.description || !form.date || !form.time) return;

    onSubmit(form);
    setForm(initialForm);
  }

  return (
    <div className="panel p-6">
      <p className="text-sm uppercase tracking-[0.2em] text-amber-300/80">Event Creation</p>
      <h3 className="mt-2 text-xl font-bold">Schedule a guild event</h3>

      <form onSubmit={handleSubmit} className="mt-5 grid gap-4">
        <input
          value={form.title}
          onChange={(e) => updateField("title", e.target.value)}
          placeholder="Event title"
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none"
        />

        <textarea
          value={form.description}
          onChange={(e) => updateField("description", e.target.value)}
          placeholder="Event description"
          rows={3}
          className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/35 outline-none"
        />

        <div className="grid gap-4 md:grid-cols-3">
          <input
            type="date"
            value={form.date}
            onChange={(e) => updateField("date", e.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
          />

          <input
            type="time"
            value={form.time}
            onChange={(e) => updateField("time", e.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
          />

          <select
            value={form.type}
            onChange={(e) => updateField("type", e.target.value)}
            className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none"
          >
            <option value="raid">raid</option>
            <option value="social">social</option>
            <option value="meeting">meeting</option>
            <option value="quest">quest</option>
          </select>
        </div>

        <div>
          <Button type="submit">Create Event</Button>
        </div>
      </form>
    </div>
  );
}