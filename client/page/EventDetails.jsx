import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import axios from "axios";

function EventDetails() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [ticket, setTicket] = useState("");

  useEffect(() => {
    fetchEvent();
  }, []);

  const fetchEvent = async () => {
    const res = await axios.get("http://localhost:5000/events");

    const selectedEvent = res.data.find(
      (item) => item._id === id
    );

    setEvent(selectedEvent);
  };

  const handleBooking = async () => {
    const ticketId =
      "TICKET" + Math.floor(Math.random() * 100000);

    setTicket(ticketId);
  };

  if (!event) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-[500px]">
        
        <h1 className="text-3xl font-bold text-center mb-4">
          {event.title}
        </h1>

        <p className="text-lg mb-2">
          📅 {event.date}
        </p>

        <p className="text-lg mb-2">
          📍 {event.location}
        </p>

        <p className="text-gray-600 mb-5">
          {event.description}
        </p>

        <button
          onClick={handleBooking}
          className="w-full bg-black text-white py-2 rounded-lg"
        >
          Book Event
        </button>

        {ticket && (
          <div className="mt-5 bg-green-100 p-4 rounded-lg text-center">
            <h2 className="text-xl font-bold text-green-700">
              Booking Confirmed 🎉
            </h2>

            <p className="mt-2">
              Your Ticket ID: {ticket}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default EventDetails;