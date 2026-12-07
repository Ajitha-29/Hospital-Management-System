import React from "react";
import DashboardLayout from "./DashboardLayout";

function AdminDashboard() {
   const recentAppointments = [
    {
        id: 1,
        patient: "Rahul Sharma",
        doctor: "Dr. Ajay Kumar",
        date: "08 Dec 2026",
        time: "09:30 AM",
        status: "Confirmed"
    },
    {
        id: 2,
        patient: "Priya Nair",
        doctor: "Dr. Harish",
        date: "08 Dec 2026",
        time: "10:30 AM",
        status: "Pending"
    },
    {
        id: 3,
        patient: "Arun Kumar",
        doctor: "Dr. Priya",
        date: "09 Dec 2026",
        time: "11:00 AM",
        status: "Completed"
    },
    {
        id: 4,
        patient: "Meena Devi",
        doctor: "Dr. Kumar",
        date: "09 Dec 2026",
        time: "02:00 PM",
        status: "Confirmed"
    },
    {
        id: 5,
        patient: "Vijay Raj",
        doctor: "Dr. Anita",
        date: "10 Dec 2026",
        time: "04:00 PM",
        status: "Pending"
    }
];

    // Sample hospital statistics
    const statistics = [
        {
            title: "Total Patients",
            count: 250,
            icon: "👥"
        },
        {
            title: "Total Doctors",
            count: 18,
            icon: "👨‍⚕️"
        },
        {
            title: "Total Appointments",
            count: 75,
            icon: "📅"
        },
        {
            title: "Total Departments",
            count: 8,
            icon: "🏥"
        }
    ];

    const menuItems = [
        { name: "Dashboard", path: "/admin-dashboard" },
        { name: "Patients", path: "/admin-patients" },
        { name: "Doctors", path: "/doctor-dashboard" },
        { name: "Appointments", path: "/admin-appointments" },
        { name: "Departments", path: "/admin-departments" },
        { name: "Profile", path: "/admin-profile" }
    ];
        

    return (
        <DashboardLayout
            role="Admin"
            userName="Administrator"
            menuItems={menuItems}
        >
            <div className="admin-dashboard">

                <h2 className="dashboard-welcome">
                    Hospital Overview
                </h2>

                <p className="dashboard-description">
                    Here's a summary of hospital activities.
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
                    <h3>Welcome, Administrator!</h3>

                    <p>
                        You can manage patients, doctors,
                        appointments and hospital departments
                        from your dashboard.
                    </p>
                </div>

            </div>
            {/* Recent Appointments Section */}

<div className="recent-appointments">

    <div className="appointments-heading">
        <div>
            <h3>Recent Appointments</h3>
            <p>Overview of recently scheduled appointments</p>
        </div>
        <span className="appointment-count">
            {recentAppointments.length} Bookings
        </span>
    </div>

    <div className="appointments-table-wrapper">
        <table className="appointments-table">

            <thead>
                <tr>
                    <th>Patient Name</th>
                    <th>Doctor</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                </tr>
            </thead>

            <tbody>
                {recentAppointments.map((appointment) => (
                    <tr key={appointment.id}>
                        <td>{appointment.patient}</td>
                        <td>{appointment.doctor}</td>
                        <td>{appointment.date}</td>
                        <td>{appointment.time}</td>
                        <td>
                            <span className={`appointment-status ${appointment.status.toLowerCase()}`}>
                                {appointment.status}
                            </span>
                        </td>
                    </tr>
                ))}
            </tbody>

        </table>
    </div>

</div>
        </DashboardLayout>
    );
}


export default AdminDashboard;