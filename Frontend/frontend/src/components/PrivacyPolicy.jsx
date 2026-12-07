import React from "react";
import { Link } from "react-router-dom";
import "./registration.css";

function PrivacyPolicy() {
    return (
        <div className="policy-page">
            <h1>Privacy Policy</h1>

            <p>
                Karthik Nursing Home respects your privacy. This page
                explains how personal information may be handled when
                using this application.
            </p>

            <h2>1. Information We Collect</h2>
            <p>
                The application may collect information such as your
                full name, date of birth, gender, email address, phone
                number, and address.
            </p>

            <h2>2. Purpose of Collecting Information</h2>
            <p>
                Your information may be used for account registration,
                patient identification, appointment management, and
                communication related to hospital services.
            </p>

            <h2>3. Protection of Information</h2>
            <p>
                Appropriate security measures should be used to protect
                personal information from unauthorized access, misuse,
                or disclosure.
            </p>

            <h2>4. Sharing of Information</h2>
            <p>
                Personal information should only be shared with authorized
                personnel or where required for legitimate hospital
                operations or by applicable law.
            </p>

            <h2>5. Data Accuracy</h2>
            <p>
                Users should provide accurate information and inform
                the hospital if their personal details change.
            </p>

            <h2>6. Updates to This Policy</h2>
            <p>
                This privacy policy may be updated when the application
                or its information-handling practices change.
            </p>

            <h2>7. Contact</h2>
            <p>
                For questions about privacy, please contact
                Karthik Nursing Home.
            </p>

            <Link to="/registration">Back to Registration</Link>
        </div>
    );
}

export default PrivacyPolicy;