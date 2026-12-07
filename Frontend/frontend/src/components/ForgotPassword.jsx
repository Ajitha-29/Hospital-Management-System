import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./login.css";

function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        if (!email.trim()) {
            setError("Please enter your email address.");
            return;
        }

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (!emailPattern.test(email.trim())) {
            setError("Please enter a valid email address.");
            return;
        }

        setSuccess(
            "Your email address has been accepted. Password recovery will be available once the backend is connected."
        );
    };

    return (
        <div className="login-container">

            <h1>Karthik Nursing Home</h1>
            <h2>Forgot Password?</h2>

            <p>
                Enter your registered email address to begin
                the password recovery process.
            </p>

            <form onSubmit={handleSubmit} noValidate>

                <label>Email Address</label>

                <input
                    type="email"
                    placeholder="Enter your registered email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setError("");
                        setSuccess("");
                    }}
                />

                {error && (
                    <span className="error-message">
                        {error}
                    </span>
                )}

                {success && (
                    <span className="success-message">
                        {success}
                    </span>
                )}

                <button type="submit">
                    Submit
                </button>

                <p>
                    <Link to="/login">
                        Back to Login
                    </Link>
                </p>

            </form>

        </div>
    );
}

export default ForgotPassword;