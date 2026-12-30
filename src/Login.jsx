import React from "react";
import "./Login.css"
import { useNavigate } from "react-router-dom";

function Login() {

    const [email, setEmail] = React.useState("");
    const [password, setPassword] = React.useState("");

    const navigate=useNavigate()

    return (
        <div className="auth-page">

            <div className="auth-card">

                <div className="auth-logo">
                    <span>H</span> HireHub
                </div>

                <h1>Welcome Back!</h1>
                <p className="auth-subtitle">
                    Login to continue your career journey.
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
                        placeholder="Enter your password"
                        value={password}
                        onChange={function(e) {
                            setPassword(e.target.value);
                        }}
                    />

                    <div className="auth-forgot">
                        <a href="/forgot-password">
                            Forgot Password?
                        </a>
                    </div>

                    <button
                        className="auth-button"
                        onClick={function() {
                            fetch("https://hirehub-wvfe.onrender.com/login", {
                                method: "POST",
                                headers: {
                                    "Content-Type": "application/json"
                                },
                                body: JSON.stringify({
                                    email: email,
                                    password: password
                                })
                            })
                            .then(function(response) {
                                return response.json();
                            })
                            .then(function(data) {
                                console.log(data);

                                if (data.token) {
                                    localStorage.setItem("token", data.token),
                                    localStorage.setItem("status", data.status);

                                  if(data.status==="employee"){navigate("/profile")}
                                   if(data.status==="employer"){navigate("/companyprofile")}   
                                }
                            });
                        }}
                    >
                        Login
                    </button>

                </div>

                <p className="auth-footer">
                    Don't have an account?
                    <a href="/register"> Register</a>
                </p>

            </div>

        </div>
    );
}

export default Login;