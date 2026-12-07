import React, { useState } from "react";
import "./registration.css";
import { useNavigate, Link } from "react-router-dom";

function Registration() {
    const navigate = useNavigate();

    const [values, setValues] = useState({
        fullName: "",
        dob: "",
        gender: "",
        email: "",
        phoneNumber: "",
        address: "",
        password: "",
        confirmPassword: ""
    });

    const [errors, setErrors] = useState({});

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // Terms and Conditions checkbox
    const [termsAccepted, setTermsAccepted] = useState(false);

    // Today's date in local time
    const today = new Date();
    const maxDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    // Password strength
    const getPasswordStrength = () => {
        const password = values.password;

        if (!password) return "";

        if (password.length < 8) return "Weak";

        const hasLetter = /[A-Za-z]/.test(password);
        const hasNumber = /[0-9]/.test(password);
        const hasSpecial = /[^A-Za-z0-9]/.test(password);

        if (hasLetter && hasNumber && hasSpecial) return "Strong";
        if (hasLetter && hasNumber) return "Medium";

        return "Weak";
    };

    // Validate individual fields
    const validateField = (name, value, currentValues = values) => {
        let error = "";

        switch (name) {
            case "fullName":
                if (!value.trim()) {
                    error = "Please enter your full name.";
                } else if (value.trim().length < 3) {
                    error = "Name must contain at least 3 characters.";
                }
                break;

            case "dob":
                if (!value) {
                    error = "Please select your date of birth.";
                } else if (value > maxDate) {
                    error = "Date of birth cannot be in the future.";
                }
                break;

            case "gender":
                if (!value) {
                    error = "Please select your gender.";
                }
                break;

            case "email": {
                const email = value.trim();

                const emailPattern =
                    /^[a-zA-Z0-9]+([._%+-][a-zA-Z0-9]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})+$/;

                if (!email) {
                    error = "Please enter your email address.";
                } else if (email.length > 254) {
                    error = "Email address is too long.";
                } else if (!emailPattern.test(email)) {
                    error = "Please enter a valid email address.";
                }
                break;
            }

            case "phoneNumber":
                if (!value) {
                    error = "Please enter your phone number.";
                } else if (value.length !== 10) {
                    error = "Phone number must contain exactly 10 digits.";
                }
                break;

            case "address":
                if (!value.trim()) {
                    error = "Please enter your address.";
                }
                break;

            case "password":
                if (!value) {
                    error = "Please create a password.";
                } else if (value.length < 8) {
                    error = "Password must contain at least 8 characters.";
                }
                break;

            case "confirmPassword":
                if (!value) {
                    error = "Please confirm your password.";
                } else if (value !== currentValues.password) {
                    error = "Passwords do not match.";
                }
                break;

            case "termsAccepted":
                if (!value) {
                    error = "Please accept the Terms & Conditions and Privacy Policy.";
                }
                break;

            default:
                break;
        }

        return error;
    };

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        const updatedValues = {
            ...values,
            [name]: value
        };

        setValues(updatedValues);

        setErrors((previousErrors) => {
            const updatedErrors = {
                ...previousErrors,
                [name]: validateField(name, value, updatedValues)
            };

            // Recheck confirm password when password changes
            if (name === "password" && updatedValues.confirmPassword) {
                updatedErrors.confirmPassword = validateField(
                    "confirmPassword",
                    updatedValues.confirmPassword,
                    updatedValues
                );
            }

            return updatedErrors;
        });
    };

    // Handle Terms and Conditions checkbox
    const handleTermsChange = (e) => {
        const checked = e.target.checked;

        setTermsAccepted(checked);

        setErrors((previousErrors) => ({
            ...previousErrors,
            termsAccepted: validateField("termsAccepted", checked)
        }));
    };

    // Validate all fields during submission
    const handleRegister = (e) => {
        e.preventDefault();

        const newErrors = {};

        Object.keys(values).forEach((field) => {
            const error = validateField(field, values[field], values);

            if (error) {
                newErrors[field] = error;
            }
        });

        // Validate Terms and Conditions
        const termsError = validateField("termsAccepted", termsAccepted);

        if (termsError) {
            newErrors.termsAccepted = termsError;
        }

        setErrors(newErrors);

        if (Object.keys(newErrors).length === 0) {
    const registeredUsers =
        JSON.parse(localStorage.getItem("registeredUsers")) || [];

    const emailExists = registeredUsers.some(
        (user) => user.email.toLowerCase() === values.email.trim().toLowerCase()
    );

    if (emailExists) {
        alert("This email is already registered.");
        return;
    }

    registeredUsers.push({
        fullName: values.fullName.trim(),
        email: values.email.trim(),
        password: values.password,
        role: "Patient"
    });

    localStorage.setItem(
        "registeredUsers",
        JSON.stringify(registeredUsers)
    );

    alert("Registration successful!");
    navigate("/login");
}
    };

    // Clear all fields and errors
    const handleClear = () => {
        setValues({
            fullName: "",
            dob: "",
            gender: "",
            email: "",
            phoneNumber: "",
            address: "",
            password: "",
            confirmPassword: ""
        });

        setErrors({});
        setShowPassword(false);
        setShowConfirmPassword(false);
        setTermsAccepted(false);
    };

    // Reusable error message
    const ErrorMessage = ({ message }) => {
        if (!message) return null;

        return (
            <small className="error-message">
                {message}
            </small>
        );
    };

    return (
        <div className="registration-page">

            {/* Left hospital panel */}
            <div className="hospital-panel">

                <div className="hospital-logo">
                    <span className="medical-cross">+</span>
                    <span>Karthik Nursing Home</span>
                </div>

                <div className="hospital-welcome">
                    <p className="welcome-label">WELCOME TO OUR HOSPITAL</p>

                    <h1>Your Health,<br />Our Priority.</h1>

                    <p className="hospital-description">
                        We are committed to providing quality healthcare
                        and compassionate patient care.
                    </p>

                    <div className="hospital-highlight">
                        <span className="highlight-icon">♥</span>
                        <div>
                            <strong>Care with compassion</strong>
                            <p>Your well-being matters to us.</p>
                        </div>
                    </div>
                </div>

                <p className="hospital-footer">
                    Caring for you, every step of the way.
                </p>

            </div>

            {/* Registration form */}
            <div className="registration-panel">

                <div className="registration-heading">
                    <p className="form-label">PATIENT PORTAL</p>
                    <h2>Create Your Account</h2>
                    <p>Enter your details to register as a patient.</p>
                </div>

                <form id="registration-form" onSubmit={handleRegister} noValidate>

                    <div className="form-grid">

                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                name="fullName"
                                placeholder="Enter your full name"
                                value={values.fullName}
                                onChange={handleChange}
                                className={errors.fullName ? "input-error" : ""}
                            />
                            <ErrorMessage message={errors.fullName} />
                        </div>

                        <div className="form-group">
                            <label>Date of Birth</label>
                            <input
                                type="date"
                                name="dob"
                                max={maxDate}
                                value={values.dob}
                                onChange={handleChange}
                                className={errors.dob ? "input-error" : ""}
                            />
                            <ErrorMessage message={errors.dob} />
                        </div>

                        <div className="form-group">
                            <label>Gender</label>
                            <select
                                name="gender"
                                value={values.gender}
                                onChange={handleChange}
                                className={errors.gender ? "input-error" : ""}
                            >
                                <option value="">Select Gender</option>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                            <ErrorMessage message={errors.gender} />
                        </div>

                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                name="email"
                                placeholder="Enter your email"
                                value={values.email}
                                onChange={handleChange}
                                className={errors.email ? "input-error" : ""}
                            />
                            <ErrorMessage message={errors.email} />
                        </div>

                        <div className="form-group full-width">
                            <label>Phone Number</label>
                            <input
                                type="tel"
                                name="phoneNumber"
                                placeholder="Enter 10 digit phone number"
                                value={values.phoneNumber}
                                onChange={(e) => {
                                    const digits = e.target.value
                                        .replace(/\D/g, "")
                                        .slice(0, 10);

                                    handleChange({
                                        target: {
                                            name: "phoneNumber",
                                            value: digits
                                        }
                                    });
                                }}
                                maxLength={10}
                                className={errors.phoneNumber ? "input-error" : ""}
                            />
                            <ErrorMessage message={errors.phoneNumber} />
                        </div>

                        <div className="form-group full-width">
                            <label>Address</label>
                            <textarea
                                name="address"
                                placeholder="Enter your full address"
                                rows="3"
                                value={values.address}
                                onChange={handleChange}
                                className={errors.address ? "input-error" : ""}
                            ></textarea>
                            <ErrorMessage message={errors.address} />
                        </div>

                        <div className="form-group">
                            <label>Password</label>

                            <div className="password-field">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    placeholder="Create password"
                                    value={values.password}
                                    onChange={handleChange}
                                    className={errors.password ? "input-error" : ""}
                                />

                                <button
                                    type="button"
                                    className="toggle-password"
                                    onClick={() => setShowPassword(!showPassword)}
                                >
                                    {showPassword ? "Hide" : "Show"}
                                </button>
                            </div>

                            <ErrorMessage message={errors.password} />

                            {values.password && (
                                <p className={`password-strength ${getPasswordStrength().toLowerCase()}`}>
                                    Password strength: {getPasswordStrength()}
                                </p>
                            )}
                        </div>

                        <div className="form-group">
                            <label>Confirm Password</label>

                            <div className="password-field">
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    name="confirmPassword"
                                    placeholder="Confirm password"
                                    value={values.confirmPassword}
                                    onChange={handleChange}
                                    className={errors.confirmPassword ? "input-error" : ""}
                                />

                                <button
                                    type="button"
                                    className="toggle-password"
                                    onClick={() =>
                                        setShowConfirmPassword(!showConfirmPassword)
                                    }
                                >
                                    {showConfirmPassword ? "Hide" : "Show"}
                                </button>
                            </div>

                            <ErrorMessage message={errors.confirmPassword} />
                        </div>

                    </div>

                    {/* Terms and Conditions */}
                    <div className="terms-section">

                        <label className="terms-label">
                            <input
                                type="checkbox"
                                checked={termsAccepted}
                                onChange={handleTermsChange}
                            />

                            <span>
                                I agree to the{" "}
                                <Link to="/terms-and-conditions" target="_blank">
                                    Terms & Conditions
                                </Link>
                                {" "}and{" "}
                                <Link to="/privacy-policy" target="_blank">
                                    Privacy Policy
                                </Link>.
                            </span>
                        </label>

                        <ErrorMessage message={errors.termsAccepted} />

                    </div>

                    <div className="registration-buttons">
                        <button type="submit" className="register-button">
                            Create Account
                        </button>

                        <button
                            type="button"
                            className="clear-button"
                            onClick={handleClear}
                        >
                            Clear Form
                        </button>
                    </div>

                    <p className="login-link">
                        Already have an account?{" "}
                        <span onClick={() => navigate("/login")}>
                            Sign in
                        </span>
                    </p>

                </form>

                <p className="privacy-note">
                    Your information is intended for patient registration.
                </p>

            </div>
        </div>
    );
}

export default Registration;