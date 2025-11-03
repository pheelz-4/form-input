import React from "react";

const Navbar = () => {
    return(
        <nav className="navbar">
            <div className="nav-left">
                <h2 className="logo">DevTasks</h2>
                <input type="text"  className="search-bar" placeholder="Search tasks..."/>
            </div>

            <div className="nav-right">
                <button className="nav-btn">+ Add tasks</button>
                <button className="nav-btn">Calender</button>
                <label className="switch">
                    <input type="checkbox" />
                    <span className="slider"></span>
                </label>
                <div className="profile-icon"></div>

            </div>

        </nav>
    );
}
export default Navbar;