import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateEvent() {
  const navigate = useNavigate();

  const [eventData, setEventData] = useState({
    title: "",
    date: "",
    location: "",
    description: ""
  });

  const handleChange = (e) => {
    setEventData({
      ...eventData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/create-event",
        eventData
      );

      alert(res.data.message);

      navigate("/welcome");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-xl shadow-lg w-[500px]"
      >
        <h1 className="text-3xl font-bold text-center mb-6">
          Create New Event
        </h1>

        <input
          type="text"
          name="title"
          placeholder="Event Title"
          className="w-full border p-2 mb-4"
          onChange={handleChange}
        />

        <input
          type="text"
          name="date"
          placeholder="Event Date"
          className="w-full border p-2 mb-4"
          onChange={handleChange}
        />

        <input
          type="text"
          name="location"
          placeholder="Event Location"
          className="w-full border p-2 mb-4"
          onChange={handleChange}
        />

        <textarea
          name="description"
          placeholder="Event Description"
          className="w-full border p-2 mb-4"
          onChange={handleChange}
        ></textarea>

        <button
          type="submit"
          className="w-full bg-black text-white py-2 rounded-lg"
        >
          Create Event
        </button>
      </form>
    </div>
  );
}

export default CreateEvent;