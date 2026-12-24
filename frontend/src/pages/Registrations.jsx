import { ClipboardList, CalendarDays, Mail, GraduationCap } from "lucide-react";

export default function Registrations({ registrations }) {
  return <div className="page-stack"><div className="page-intro"><span className="eyebrow">STUDENT DIRECTORY</span><h2>People make the event.</h2><p>Every registration, all in one place.</p></div>
    <section className="panel"><div className="panel-heading"><div><span className="eyebrow">ATTENDEE OVERVIEW</span><h3>Registered students <span className="count-pill">{registrations.length}</span></h3></div></div>
      {registrations.length ? <div className="table-wrap"><table><thead><tr><th>STUDENT</th><th>ROLL NUMBER</th><th>DEPARTMENT</th><th>EVENT</th><th>REGISTERED</th></tr></thead><tbody>{registrations.map(r => <tr key={r._id}><td><div className="student-cell"><span className="avatar">{r.studentName?.charAt(0)?.toUpperCase()}</span><span><b>{r.studentName}</b><small><Mail size={12}/>{r.email}</small></span></div></td><td>{r.rollNumber}</td><td><span className="department"><GraduationCap size={14}/>{r.department}</span></td><td><span className="event-name"><CalendarDays size={14}/>{r.eventId?.title || "Event unavailable"}</span></td><td>{new Date(r.createdAt).toLocaleDateString("en-IN")}</td></tr>)}</tbody></table></div> : <div className="empty-state"><ClipboardList size={30}/><strong>No registrations yet</strong><span>Student registrations will appear here.</span></div>}
    </section>
  </div>;
}
