import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Sidebar.css";
import { SidebarData } from "./SidebarData";

export default function Sidebar({ handleLogout }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    return (
        <div className={`sidebar ${isOpen ? "open" : "closed"}`}>

            <div className="sidebar-header">

                <button
                    className="toggle-button"
                    onClick={toggleSidebar}
                >
                    <div className={`arrow ${isOpen ? "left" : "right"}`}></div>
                </button>

                <div className="logo">
                    <h2>{isOpen ? "My-App" : ""}</h2>
                </div>

            </div>

            <nav className="nav-menu">

                <ul>
                    {SidebarData.map((item, index) => (
                        <li key={index}>
                            <Link to={item.path}>
                                {item.icon}
                                {isOpen && <span>{item.title}</span>}
                            </Link>
                        </li>
                    ))}
                </ul>

            </nav>

            <div className="logout">
                <button onClick={handleLogout}>
                    Logout
                </button>
            </div>

        </div>
    );
}