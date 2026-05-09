import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./assets/Navbar";
import Footer from "./components/footer/footer";
import EventDetails from "../page/EventDetails";
import Welcome from "../page/Welcome";
import CreateEvent from "../page/CreateEvent";
function App() {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path ="/event/:id"  element={<EventDetails />} />
        <Route path="/Welcome" element={<Welcome />} />
         <Route path="/create-event" element={<CreateEvent />} />
      </Routes>
      <Footer/>
    </div>
  );
}

export default App;