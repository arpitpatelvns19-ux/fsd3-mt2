import { useCallback, useEffect, useState } from "react";
import { Bell, Menu, X, RefreshCw } from "lucide-react";
import Navbar from "./components/Navbar.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Events from "./pages/Events.jsx";
import Registrations from "./pages/Registrations.jsx";
import RegistrationForm from "./components/RegistrationForm.jsx";
import { addEvent, getDashboard, getEvents, removeEvent } from "./services/event.service.js";
import { addRegistration, getRegistrations } from "./services/registration.service.js";

const pageTitles = { dashboard: "Overview", events: "Manage events", register: "Student registration", registrations: "Registrations" };

export default function App() {
  const [page, setPage] = useState("dashboard");
  const [events, setEvents] = useState([]);
  const [registrations, setRegistrations] = useState([]);
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(true);
  const [mobileNav, setMobileNav] = useState(false);

  const notify = (text, type = "success") => {
    setNotice({ text, type });
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setNotice({ text: "", type: "" }), 3800);
  };

  const loadData = useCallback(async () => {
    try {
      const [eventData, registrationData, dashboardData] = await Promise.all([
        getEvents(), getRegistrations(), getDashboard()
      ]);
      setEvents(eventData.events || []);
      setRegistrations(registrationData.registrations || []);
      setStats(dashboardData);
    } catch (error) {
      notify(error.message || "Could not connect to the server. Check that backend and MongoDB are running.", "error");
    } finally { setLoading(false); }
  }, []);

  useEffect(() => { loadData(); }, [loadData]);

  async function handleAdd(event) {
    try { await addEvent(event); await loadData(); notify("Your event has been created."); }
    catch (error) { notify(error.message, "error"); throw error; }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this event and its registrations?")) return;
    try { await removeEvent(id); await loadData(); notify("Event deleted successfully."); }
    catch (error) { notify(error.message, "error"); }
  }

  async function handleRegister(registration) {
    try { await addRegistration(registration); await loadData(); notify("Student registered successfully."); }
    catch (error) { notify(error.message, "error"); throw error; }
  }

  const filteredEvents = events.filter(e => e.title.toLowerCase().includes(search.toLowerCase()));
  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <div className="app-shell">
      <div className={`mobile-overlay ${mobileNav ? "show" : ""}`} onClick={() => setMobileNav(false)} />
      <div className={`nav-holder ${mobileNav ? "open" : ""}`}><Navbar page={page} setPage={p => { setPage(p); setMobileNav(false); }}/></div>
      <main className="main-area">
        <header className="topbar"><div className="topbar-left"><button className="mobile-menu icon-button" onClick={() => setMobileNav(!mobileNav)}>{mobileNav ? <X/> : <Menu/>}</button><div><span className="eyebrow">CAMPUS EVENT PORTAL</span><h1>{pageTitles[page]}</h1></div></div><div className="topbar-right"><span className="today-label">{today}</span><button className="icon-button refresh-button" title="Refresh data" onClick={loadData}><RefreshCw size={17}/></button><span className="notification-icon"><Bell size={18}/><i/></span><div className="profile-avatar">AP</div></div></header>
        <div className="content-area">
          {notice.text && <div className={`toast ${notice.type}`}>{notice.text}<button onClick={() => setNotice({text:"",type:""})}>×</button></div>}
          {loading ? <div className="loading-state"><span className="loader"/><p>Loading your campus...</p></div> : <>
            {page === "dashboard" && <Dashboard stats={stats} events={events} registrations={registrations} setPage={setPage}/>}
            {page === "events" && <Events events={filteredEvents} onAdd={handleAdd} onDelete={handleDelete} search={search} setSearch={setSearch}/>}
            {page === "register" && <div className="page-stack"><div className="page-intro"><span className="eyebrow">GET INVOLVED</span><h2>Your next chapter starts here.</h2><p>One small sign-up. A whole lot of possibility.</p></div><RegistrationForm events={events} onSubmit={handleRegister}/></div>}
            {page === "registrations" && <Registrations registrations={registrations}/>}
          </>}
        </div>
        <footer className="site-footer"><span>© {new Date().getFullYear()} Campus Connect · Made for campus communities</span><span>Arpit Patel <b>·</b> 2500320100289</span></footer>
      </main>
    </div>
  );
}
