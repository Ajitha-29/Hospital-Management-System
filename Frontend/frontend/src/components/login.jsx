import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./login.css";

function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [rememberMe, setRememberMe] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const handleLogin = (e) => {
        e.preventDefault();

        let newErrors = {};

        if (!email.trim()) {
            newErrors.email = "Please enter your email address.";
        } else if (
            !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
        ) {
            newErrors.email = "Please enter a valid email address.";
        }

        if (!password) {
            newErrors.password = "Please enter your password.";
        } else if (password.length < 8) {
            newErrors.password = "Password must contain at least 8 characters.";
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
    const registeredUsers =
        JSON.parse(localStorage.getItem("registeredUsers")) || [];

    const user = registeredUsers.find(
        (user) =>
            user.email.toLowerCase() === email.trim().toLowerCase() &&
            user.password === password
    );

    if (user) {
        if (user.role ==="Admin"){
            navigate("/admin-dashboard");
    }
    else if(user.role === "Doctor"){
        navigate("/doctor-dashboard");
    }
    else if(user.role === "Patient"){
        navigate("/patient-dashboard");
    }
    else if(user.role === "Receptionist"){
        navigate("/receptionist-dashboard");
    }
    else {
        alert("Invalid email or password. Please register first.");
    }
    }
}
    };

    const handleClear = () => {
        setEmail("");
        setPassword("");
        setRememberMe(false);
        setShowPassword(false);
        setErrors({});
    };

    return (
        <div className="login-container">

            <h1>Karthik Nursing Home</h1>
            <h2>Patient Login</h2>

            <form onSubmit={handleLogin} noValidate>

                <label>Email Address</label>
                <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={errors.email ? "input-error" : ""}
                />

                {errors.email && (
                    <span className="error-message">
                        {errors.email}
                    </span>
                )}

                <label>Password</label>
                <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={errors.password ? "input-error" : ""}
                />

                {errors.password && (
                    <span className="error-message">
                        {errors.password}
                    </span>
                )}

                <label className="show-password">
                    <input
                        type="checkbox"
                        checked={showPassword}
                        onChange={(e) =>
                            setShowPassword(e.target.checked)
                        }
                    />
                    Show Password
                </label>

                <div className="login-options">

                    <label>
                        <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={(e) =>
                                setRememberMe(e.target.checked)
                            }
                        />
                        Remember Me
                    </label>

                    <Link to="/forgot-password">
                        Forgot Password?
                    </Link>

                </div>

                <button type="submit">Login</button>

                <button
                    type="button"
                    onClick={handleClear}
                    className="clear-button"
                >
                    Clear
                </button>

                <p>
                    Don't have an account?
                    <Link to="/registration"> Register Here</Link>
                </p>

            </form>

        </div>
    );
}


export default Login;