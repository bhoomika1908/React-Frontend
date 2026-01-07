import React, { useState } from "react";
import "./login.css";

export default function Login({ onLogin, goToSignup }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            setError("Email and password are required");
            return;
        }

        try {
            const res = await fetch(`${import.meta.env.VITE_API_BASE}/login/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                credentials: "include",
                body: JSON.stringify({ email, password }),
            });

            if (!res.ok) {
                setError("Invalid credentials");
                return;
            }

            const data = await res.json();
            onLogin && onLogin(data);
            setError("");
        } catch (err) {
            console.error(err);
            setError("Something went wrong");
        }
    };

    return (
        <div className="login-page">
            <div className="login-card">
                <h2>Login</h2>

                {error && <div className="error">{error}</div>}

                <form onSubmit={handleSubmit}>
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <label>Password</label>
                    <div className="password-box">
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <span
                            className="toggle"
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            {showPassword ? "Hide" : "Show"}
                        </span>
                    </div>

                    <button type="submit" className="login-btn">Login</button>
                </form>

                {/* Signup Link */}
                <div className="signup-text">
                    Don’t have an account?{" "}
                    <span onClick={goToSignup} className="link">
                        Sign Up
                    </span>
                </div>
            </div>
        </div>
    );
}
