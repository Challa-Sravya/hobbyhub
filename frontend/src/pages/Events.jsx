import { useEffect, useState } from "react";
import { fetchEvents, createEvent } from "../services/eventService";

export default function Events() {
    const [events, setEvents] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [date, setDate] = useState("");

   useEffect(() => {
    const loadEvents = async () => {
        try {
            const res = await fetchEvents();
            setEvents(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    loadEvents();
}, []);

   const handleSubmit = async (e) => {
    console.log('SUBMIT CLICKED');
    e.preventDefault();

    await createEvent({ title, description, date });

    setTitle("");
    setDescription("");
    setDate("");

    const res = await fetchEvents();
    setEvents(res.data);
};

    return (
        <div>
            <h2>Events</h2>

            <form onSubmit={handleSubmit}>
                <input
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
                <br />

                <textarea
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
                <br />

                <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                />
                <br />

                <button type="submit">Create Event</button>
            </form>

            <hr />

            {events.map((event) => (
                <div key={event._id}>
                    <h4>{event.title}</h4>
                    <p>{event.description}</p>
                    <small>By {event.createdBy?.name}</small>
                </div>
            ))}
        </div>
    );
}
