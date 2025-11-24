import React, { useEffect, useState } from "react";
import { getRemedialTasks, markTaskComplete } from "../api/api";
import "../App.css";
import "../styles/screens.css";

const RemedialTask = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    getRemedialTasks().then(res => setTasks(res.data));
  }, []);

  const handleComplete = async (taskId) => {
    await markTaskComplete(taskId);
    setTasks(prev => prev.filter(task => task.id !== taskId));
  };

  return (
    <div className="container">
      <h2>Remedial Tasks</h2>
      {tasks.length === 0 ? (
        <p>No tasks available.</p>
      ) : (
        <ul>
          {tasks.map(task => (
            <li key={task.id}>
              {task.title}{" "}
              <button onClick={() => handleComplete(task.id)}>Mark Complete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RemedialTask;
