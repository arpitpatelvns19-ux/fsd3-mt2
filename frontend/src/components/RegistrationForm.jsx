import { useState } from "react";
import { UserPlus } from "lucide-react";

const initial = { studentName: "", rollNumber: "", email: "", department: "", eventId: "" };

export default function RegistrationForm({ events, onSubmit }) {
  const [form, setForm] = useState(initial);
  const [busy, setBusy] = useState(false);
  const update = e => setForm({ ...form, [e.target.name]: e.target.value });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try { await onSubmit(form); setForm(initial); }
    finally { setBusy(false); }
  }

  return (
    <form className="panel registration-form" onSubmit={submit}>
      <div className="panel-heading"><div><span className="eyebrow">JOIN THE EXPERIENCE</span><h3>Student registration</h3></div><span className="heading-icon"><UserPlus size={19}/></span></div>
      <p className="muted intro">Fill in your details and choose the event you want to attend.</p>
      <div className="form-grid">
        <label className="field full">Student name<input name="studentName" value={form.studentName} onChange={update} placeholder="Your full name" required /></label>
        <label className="field">University roll number<input name="rollNumber" value={form.rollNumber} onChange={update} placeholder="e.g. 2500320100000" required /></label>
        <label className="field">Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@college.edu" required /></label>
        <label className="field full">Department<input name="department" value={form.department} onChange={update} placeholder="e.g. Computer Science & Engineering" required /></label>
        <label className="field full">Choose an event<select name="eventId" value={form.eventId} onChange={update} required><option value="">Select an available event</option>{events.map(event => <option value={event._id} key={event._id}>{event.title} — {new Date(event.eventDate).toLocaleDateString("en-IN")}</option>)}</select></label>
      </div>
      <button className="button primary full-button" disabled={busy || events.length === 0}>{busy ? "Registering..." : "Confirm registration"} <UserPlus size={17}/></button>
      {events.length === 0 && <p className="form-hint">There are no events yet. Add an event before registering.</p>}
    </form>
  );
}
