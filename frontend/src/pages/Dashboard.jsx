import { CalendarDays, Users, ArrowUpRight, Sparkles } from "lucide-react";

export default function Dashboard({ stats, events, registrations, setPage }) {
  const upcoming = [...events].filter(e => new Date(e.eventDate) >= new Date(new Date().setHours(0,0,0,0))).slice(0,3);
  return (
    <>
      <section className="welcome-banner">
        <div><span className="eyebrow light">YOUR CAMPUS, YOUR COMMUNITY</span><h2>Make room for<br/><em>what's next.</em></h2><p>Discover ideas, meet people and make every campus moment count.</p><button className="button white-button" onClick={() => setPage("events")}>Explore events <ArrowUpRight size={16}/></button></div>
        <div className="banner-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-card"><Sparkles size={25}/><strong>Ideas become<br/>experiences.</strong><span>Find your next thing.</span></div><div className="art-dot dot-one"/><div className="art-dot dot-two"/></div>
      </section>
      <div className="stats-grid">
        <div className="stat-card"><div className="stat-icon purple"><CalendarDays size={19}/></div><span>Total events</span><strong>{stats.totalEvents ?? events.length}</strong><small>Across your campus</small></div>
        <div className="stat-card"><div className="stat-icon orange"><Users size={19}/></div><span>Registrations</span><strong>{stats.totalRegistrations ?? registrations.length}</strong><small>Student sign-ups</small></div>
        <div className="stat-card"><div className="stat-icon green"><Sparkles size={19}/></div><span>Event categories</span><strong>04</strong><small>Ways to get involved</small></div>
      </div>
      <section className="panel upcoming-panel"><div className="panel-heading"><div><span className="eyebrow">SAVE YOUR SPOT</span><h3>Upcoming events</h3></div><button className="text-button" onClick={() => setPage("events")}>View all <ArrowUpRight size={15}/></button></div>
        {upcoming.length ? <div className="upcoming-list">{upcoming.map(e => <div className="upcoming-row" key={e._id}><div className="date-block"><b>{new Date(e.eventDate).getDate()}</b><span>{new Date(e.eventDate).toLocaleDateString("en-IN",{month:"short"})}</span></div><div className="upcoming-info"><strong>{e.title}</strong><span>{e.category} · {e.venue}</span></div><span className="upcoming-arrow"><ArrowUpRight size={17}/></span></div>)}</div> : <div className="empty-state compact"><CalendarDays size={25}/><strong>No upcoming events yet</strong><span>Add the first campus event to get started.</span></div>}
      </section>
    </>
  );
}
