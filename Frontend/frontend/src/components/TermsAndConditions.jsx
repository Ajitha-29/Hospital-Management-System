import React from "react";
import { Link } from "react-router-dom";
import "./registration.css";

function TermsAndConditions() {
    return (
        <div className="policy-page">
            <h1>Terms and Conditions</h1>

            <p>
                Welcome to Karthik Nursing Home. By creating an account
                and using this application, you agree to the following
                terms and conditions.
            </p>

            <h2>1. Accurate Information</h2>
            <p>
                You must provide correct and complete personal information
                during registration. Please update your details if they
                change.
            </p>

            <h2>2. Account Security</h2>
            <p>
                You are responsible for keeping your login credentials
                confidential. Do not share your password with others.
            </p>

            <h2>3. Appointment Management</h2>
            <p>
                Patients should provide accurate information when
                requesting or managing appointments. Please inform the
                hospital if you need to cancel or reschedule an appointment.
            </p>

            <h2>4. Proper Use of the Application</h2>
            <p>
                Users must use this application responsibly and must not
                provide false information or misuse its features.
            </p>

            <h2>5. Medical Information</h2>
            <p>
                Information provided through this application is not a
                substitute for professional medical advice, diagnosis,
                or treatment.
            </p>

            <h2>6. Changes to These Terms</h2>
            <p>
                Karthik Nursing Home may update these terms when necessary.
                Users should review this page for any changes.
            </p>

            <h2>7. Contact</h2>
            <p>
                For questions about these terms, please contact
                Karthik Nursing Home.
            </p>

            <Link to="/registration">Back to Registration</Link>
        </div>
    );
}

export default TermsAndConditions;