import React, { useState } from "react";
import { checkInStudent } from "../api/api";
import "../App.css";
import "../styles/screens.css";

function StudentCheckin() {
const [studentId, setStudentId] = useState("");
const [name, setName] = useState("");
const [status, setStatus] = useState("");

const handleCheckin = async () => {
try {
// Call backend with both student ID and name
const res = await checkInStudent({
student_id: studentId,
name,
quiz_score: 10,      // Example value
focus_minutes: 120,  // Example value
});


  // Display success status
  setStatus(res.data.status || res.data.message);
} catch (err) {
  // Handle 404 (student not found) separately
  if (err.response?.status === 404) {
    setStatus("Student not found!");
  } else {
    setStatus(err.response?.data?.error || "Error checking in");
  }
}


};

return ( <div className="container"> <h2>Student Check-in</h2>
<input
value={studentId}
onChange={(e) => setStudentId(e.target.value)}
placeholder="Enter Student ID"
/>
<input
value={name}
onChange={(e) => setName(e.target.value)}
placeholder="Enter Your Name"
/> <button onClick={handleCheckin}>Check In</button>
{status && <p className="status-msg">{status}</p>} </div>
);
}

export default StudentCheckin;
