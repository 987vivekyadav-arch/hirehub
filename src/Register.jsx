import React from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";

function Register() {

    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");
    const [status, setStatus] = React.useState("");

    const navigate=useNavigate()

    return (
        <div className="auth-page">

            <div className="auth-card">

                <div className="auth-logo">
                    <span>H</span> HireHub
                </div>

                <h1>Create Account</h1>

                <p className="auth-subtitle">
                    Join HireHub and discover new opportunities.
                </p>

                <div className="auth-form">

                    <label>Email Address</label>

                    <input
                        className="auth-input"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={function(e) {
                            setEmail(e.target.value);
                        }}
                    />

                    <label>Password</label>

                    <input
                        className="auth-input"
                        type="password"
                        placeholder="Create a password"
                        value={password}
                        onChange={function(e) {
                            setPassword(e.target.value);
                        }}
                    />

                    <label>I want to</label>

                    <div className="register-options">

                        <button
                            type="button"
                            className={status === "employee" ? "register-option active" : "register-option"}
                            onClick={function() {
                                setStatus("employee");
                            }}
                        >
                            <span className="register-option-icon">👨‍💼</span>
                            <span>Looking for Job</span>
                        </button>

                        <button
                            type="button"
                            className={status === "employer" ? "register-option active" : "register-option"}
                            onClick={function() {
                                setStatus("employer");
                            }}
                        >
                            <span className="register-option-icon">🏢</span>
                            <span>Employer</span>
                        </button>

                    </div>

                    <button
                        className="auth-button"
                        disabled={!status}
                        onClick={function() {

                            fetch("https://hirehub-wvfe.onrender.com/register", {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    email: email,
                                    password: password,
                                    status: status
                                })
                            })
                            .then(function(response) {
                                return response.json();
                            })
                            .then(function(data) {
                                console.log(data);
navigate("/login")
                            });

                        }}
                    >
                        Create Account
                    </button>

                </div>

                <p className="auth-footer">
                    Already have an account?
                    <a href="/login"> Login</a>
                </p>

            </div>

        </div>
    );
}

export default Register;