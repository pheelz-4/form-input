import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import TaskList from "./TaskList";

function App() {
    return(
        <>
        <Navbar />
        <div className="main-container">
        <Sidebar />
        <TaskList />
        </div>
       
        </>
    )
}

export default App;