import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Notification from "./Notification";
import Sign_Up from "./Sign_Up";
import Login from "./Login";
import FindDoctorSearch from "./FindDoctorSearch";

function App() {
  return (
    <Router>
      <div className="App">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<FindDoctorSearch />} />
            <Route path="/signup" element={<Sign_Up />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
        <Notification />
      </div>
    </Router>
  );
}

export default App;
