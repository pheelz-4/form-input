import React, { useState } from "react";

const TaskList = () => {
  const [filter, setFilter] = useState("All");
  const tasks = [
    { id: 1, title: "Read 10 pages of a programming book", time: "12:00pm", progress: 60 },
    { id: 2, title: "Watch a React.js tutorial", time: "5:00am", progress: 40 },
    { id: 3, title: "Practice JavaScript array methods", time: "7:00pm", progress: 80 },
    { id: 4, title: "Complete one coding challenge on LeetCode", time: "9:30pm", progress: 78 },
  ];

  return (
    <section className="hero-section">
      <div className="task-header">
        <h2>Welcome, Pheelz.</h2>
        <p>Track and manage your daily tasks!</p>
        <div className="filter-buttons">
          <button className={filter === "All" ? "active" : ""} onClick={() => setFilter("All")}>All</button>
          <button className={filter === "Pending" ? "active" : ""} onClick={() => setFilter("Pending")}>Pending</button>
          <button className={filter === "Completed" ? "active" : ""} onClick={() => setFilter("Completed")}>Completed</button>
        </div>
      </div>

      <div className="task-list">
        {tasks.map((task) => (
          <div key={task.id} className="task-card">
            <div className="task-title"><input type="checkbox" className="check-box"/> {task.title}</div>
            <p className="task-time">{task.time}</p>
            <p className="progress-label">Progress</p>
            <input type="range" value={task.progress} readOnly />
          </div>
        ))}
      </div>
    </section>
  );
};

export default TaskList;