import axios from "axios";

export const fetchEvents = () =>
    axios.get("http://localhost:5000/api/events", {
        withCredentials: true,
    });

export const createEvent = (data) =>
    axios.post("http://localhost:5000/api/events", data, {
        withCredentials: true,
    });
