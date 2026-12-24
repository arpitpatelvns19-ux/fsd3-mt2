import { CalendarDays, LayoutDashboard, PlusCircle, ClipboardList } from "lucide-react";

const links = [
  ["dashboard", "Overview", LayoutDashboard],
  ["events", "Manage events", CalendarDays],
  ["register", "Register student", PlusCircle],
  ["registrations", "Registrations", ClipboardList]
];

export default function Navbar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <div className="brand"><span className="brand-mark"><CalendarDays size={21} /></span><span>campus<span className="brand-light">.connect</span></span></div>
      <p className="nav-caption">WORKSPACE</p>
      <nav>
        {links.map(([id, label, Icon]) => (
          <button key={id} className={`nav-link ${page === id ? "active" : ""}`} onClick={() => setPage(id)}>
            <Icon size={18} strokeWidth={1.8} /> {label}
          </button>
        ))}
      </nav>
      <div className="sidebar-bottom"><div className="live-dot" /> Campus portal <span>v1.0</span></div>
    </aside>
  );
}
