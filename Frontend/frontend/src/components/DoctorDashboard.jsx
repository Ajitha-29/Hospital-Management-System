import React from "react";
import DashboardLayout from "./DashboardLayout";

function DoctorDashboard() {

    const statistics = [
        {
            title: "Today's Appointments",
            count: 12,
            icon: "📅"
        },
        {
            title: "Total Patients",
            count: 85,
            icon: "👥"
        },
        {
            title: "Completed Consultations",
            count: 8,
            icon: "✅"
        },
        {
            title: "Pending Appointments",
            count: 4,
            icon: "⏳"
        }
    ];

    const menuItems = [
        { name: "Dashboard", path: "/doctor-dashboard" },
        { name: "My Appointments", path: "/doctor-appointments" },
        { name: "My Patients", path: "/doctor-patients" },
        { name: "Prescriptions", path: "/doctor-prescriptions" },
        { name: "My Profile", path: "/doctor-profile" }
    ];

    return (
        <DashboardLayout
            role="Doctor"
            userName="Dr. Kumar"
            menuItems={menuItems}
        >
            <div className="admin-dashboard">

                <h2 className="dashboard-welcome">
                    Doctor Overview
                </h2>

                <p className="dashboard-description">
                    Welcome back, Dr. Kumar. Here is your daily summary.
                </p>

                <div className="statistics-container">

                    {statistics.map((item, index) => (
                        <div className="stat-card" key={index}>
                            <div className="stat-icon">
                                {item.icon}
                            </div>

                            <div>
                                <h3>{item.count}</h3>
                                <p>{item.title}</p>
                            </div>
                        </div>
                    ))}

                </div>

                <div className="admin-welcome-card">
                    <h3>Welcome, Dr. Kumar!</h3>

                    <p>
                        Manage your appointments, view patient
                        information and review consultation
                        activities from your dashboard.
                    </p>
                </div>

            </div>
        </DashboardLayout>
    );
}

export default DoctorDashboard;