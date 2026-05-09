import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Welcome() {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/events");
      console.log(res.data);
      setEvents(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      
      {/* Welcome Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-black">
          Welcome to EventHub 🎉
        </h1>

        <p className="text-gray-600 mt-2">
          Explore upcoming events and book your seat
        </p>
      </div>

      {/* Event Cards */}
      <div className="grid md:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event._id}
            className="bg-white shadow-lg rounded-xl p-6"
          >
            <h2 className="text-2xl font-bold mb-2">
              {event.title}
            </h2>

            <p className="text-gray-600">
              📅 {event.date}
            </p>

            <p className="text-gray-600">
              📍 {event.location}
            </p>

            <p className="mt-3 text-gray-500">
              {event.description}
            </p>

            <Link to={`/event/${event._id}`}>
              <button className="mt-4 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Welcome;