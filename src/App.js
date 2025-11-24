import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import StudentCheckin from "./screens/StudentCheckin";
import FocusMode from "./screens/FocusMode";
import RemedialTask from "./screens/RemedialTask";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Check-in</Link>
        <Link to="/focus">Focus Mode</Link>
        <Link to="/remedial">Remedial</Link>
      </nav>
      <Routes>
        <Route path="/" element={<StudentCheckin />} />
        <Route path="/focus" element={<FocusMode />} />
        <Route path="/remedial" element={<RemedialTask />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
