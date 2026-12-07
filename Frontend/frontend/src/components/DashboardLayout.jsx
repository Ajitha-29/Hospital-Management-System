import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Dashboard.css";

function DashboardLayout({ role, userName, menuItems, children }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        const confirmLogout = window.confirm(
            "Are you sure you want to logout?"
        );

        if (confirmLogout) {
            navigate("/login");
        }
    };

    return (
        <div className="dashboard-container">

            {/* Sidebar */}
            <aside className="dashboard-sidebar">
                <div className="hospital-brand">
                    <h2>Karthik Nursing Home</h2>
                    <p>Hospital Management System</p>
                </div>

                <nav className="sidebar-menu">
                    {menuItems.map((item, index) => (
                        <Link
                            to={item.path}
                            className="sidebar-link"
                            key={index}
                        >
                            {item.name}
                        </Link>
                    ))}
                </nav>

                <button
                    className="logout-button"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </aside>

            {/* Main Area */}
            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <h2>{role} Dashboard</h2>
                        <p>Welcome to Karthik Nursing Home</p>
                    </div>

                    <div className="dashboard-user">
                        <span>{userName}</span>
                        <span className="user-role">{role}</span>
                    </div>
                </header>

                <section className="dashboard-content">
                    {children}
                </section>

            </main>
        </div>
    );
}

export default DashboardLayout;