import React, { useState } from "react";
import "./signup.css";

export default function Signup({ onSignupSuccess, goToLogin }) {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!form.username || !form.email || !form.password) {
            setError("All fields are required");
            return;
        }

        try {
            const res = await fetch(`${import.meta.env.VITE_API_BASE}/signup/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form),
            });

            if (!res.ok) {
                const data = await res.json();
                setError(data.error || "Signup failed");
                return;
            }

            setSuccess("Registration successful! You can login now.");

            // after success: auto switch to login screen
            setTimeout(() => {
                onSignupSuccess && onSignupSuccess();
            }, 1200);

        } catch (err) {
            setError("Something went wrong.");
        }
    };

    return (
        <div className="signup-page">
            <div className="signup-card">
                <h2>Create Account</h2>

                {error && <div className="error">{error}</div>}
                {success && <div className="success">{success}</div>}

                <form onSubmit={handleSubmit}>
                    <label>Username</label>
                    <input
                        name="username"
                        type="text"
                        placeholder="Enter username"
                        value={form.username}
                        onChange={handleChange}
                    />

                    <label>Email</label>
                    <input
                        name="email"
                        type="email"
                        placeholder="Enter email"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <label>Password</label>
                    <input
                        name="password"
                        type="password"
                        placeholder="Enter password"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <button type="submit" className="signup-btn">Sign Up</button>
                </form>

                {/* 🔥 FIXED: SPA-safe link using goToLogin() */}
                <div className="login-text">
                    Already have an account?{" "}
                    <span onClick={goToLogin} className="link">
                        Login
                    </span>
                </div>
            </div>
        </div>
    );
}
