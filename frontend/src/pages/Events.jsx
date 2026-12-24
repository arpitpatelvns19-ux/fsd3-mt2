import EventForm from "../components/EventForm.jsx";
import EventList from "../components/EventList.jsx";

export default function Events({ events, onAdd, onDelete, search, setSearch }) {
  return <div className="page-stack"><div className="page-intro"><span className="eyebrow">EVENT MANAGEMENT</span><h2>Bring an idea to life.</h2><p>Create campus experiences and keep track of what's coming up.</p></div><div className="events-layout"><EventForm onSubmit={onAdd}/><EventList events={events} onDelete={onDelete} search={search} setSearch={setSearch}/></div></div>;
}
