import { useState } from "react";
import { Plus } from "lucide-react";

const initial = { title: "", description: "", category: "Workshop", venue: "", eventDate: "", maxParticipants: 50 };

export default function EventForm({ onSubmit }) {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await onSubmit({ ...form, maxParticipants: Number(form.maxParticipants) });
      setForm(initial);
    } finally { setBusy(false); }
  }

  return (
    <form className="panel form-panel" onSubmit={submit}>
      <div className="panel-heading"><div><span className="eyebrow">NEW OPPORTUNITY</span><h3>Create an event</h3></div><span className="heading-icon"><Plus size={19}/></span></div>
      <div className="form-grid">
        <label className="field full">Event title<input name="title" value={form.title} onChange={update} placeholder="e.g. Future of AI Workshop" required /></label>
        <label className="field full">Description<textarea name="description" value={form.description} onChange={update} placeholder="What will students learn or experience?" rows="3" required /></label>
        <label className="field">Category<select name="category" value={form.category} onChange={update}><option>Workshop</option><option>Seminar</option><option>Hackathon</option><option>Competition</option></select></label>
        <label className="field">Venue<input name="venue" value={form.venue} onChange={update} placeholder="e.g. Seminar Hall 2" required /></label>
        <label className="field">Event date<input type="date" name="eventDate" value={form.eventDate} onChange={update} min={new Date().toISOString().slice(0,10)} required /></label>
        <label className="field">Max participants<input type="number" name="maxParticipants" value={form.maxParticipants} onChange={update} min="1" required /></label>
      </div>
      <button className="button primary full-button" disabled={busy}>{busy ? "Creating..." : "Create event"} <Plus size={17}/></button>
    </form>
  );
}
