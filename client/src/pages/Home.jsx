import React from 'react'
import { Link } from 'react-router-dom';

function Home() {
  const events = [
    {
      id: 1,
      title: "Tech Conference",
      date: "20 April 2026",
      location: "Indore",
    },
    {
      id: 2,
      title: "Music Fest",
      date: "25 April 2026",
      location: "Mumbai",
    },
    {
      id: 3,
      title: "Startup Meetup",
      date: "28 April 2026",
      location: "Bangalore",
    },
    {
      id: 4,
      title: "Coding Hackathon",
      date: "30 April 2026",
      location: "Pune",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">
        Upcoming Events 🎉
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {events.map((event) => (
          <div
            key={event.id}
            className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition"
          >
            <h2 className="text-xl font-semibold">{event.title}</h2>
            <p className="text-gray-600 mt-2">📅 {event.date}</p>
            <p className="text-gray-600">📍 {event.location}</p>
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

export default Home;