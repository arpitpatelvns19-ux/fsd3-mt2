import { CalendarDays, MapPin, Users, Trash2, Search, Clock3 } from "lucide-react";

const dateFormat = value => new Date(value).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function EventList({ events, onDelete, search, setSearch }) {
  return (
    <section className="panel">
      <div className="panel-heading list-heading"><div><span className="eyebrow">WHAT'S HAPPENING</span><h3>Campus events <span className="count-pill">{events.length}</span></h3></div>
        <div className="search-box"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search events..." /></div>
      </div>
      {events.length ? <div className="event-grid">{events.map(event => (
        <article className="event-card" key={event._id}>
          <div className="event-card-top"><span className={`category-tag ${event.category.toLowerCase()}`}>{event.category}</span><button className="icon-button danger" title="Delete event" onClick={() => onDelete(event._id)}><Trash2 size={16}/></button></div>
          <h4>{event.title}</h4><p className="event-description">{event.description}</p>
          <div className="event-meta"><span><CalendarDays size={15}/>{dateFormat(event.eventDate)}</span><span><MapPin size={15}/>{event.venue}</span><span><Users size={15}/>{event.maxParticipants} seats</span></div>
        </article>
      ))}</div> : <div className="empty-state"><CalendarDays size={30}/><strong>No events found</strong><span>Create an event or try another search.</span></div>}
    </section>
  );
}
