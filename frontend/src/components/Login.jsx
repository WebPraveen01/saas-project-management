
import { useState } from "react";
import { loginUser, registerUser } from "../services/authService";
import "./Login.css";

function Login({ onLoginSuccess }) {

    const [isRegister, setIsRegister] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prevData) => ({
            ...prevData,
            [name]: value
        }));
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const data = await loginUser(
                formData.email,
                formData.password
            );

            onLoginSuccess(data);

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Login failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");
            setSuccess("");

            const data = await registerUser(
                formData.name,
                formData.email,
                formData.password
            );

            setSuccess(data.message);

            setFormData({
                name: "",
                email: "",
                password: ""
            });

            setIsRegister(false);

        } catch (error) {
            setError(
                error.response?.data?.email ||
                error.response?.data?.message ||
                "Registration failed. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <form
                className="login-form"
                onSubmit={isRegister ? handleRegister : handleLogin}
            >

                <h1>
                    {isRegister ? "Create Account" : "Welcome Back"}
                </h1>

                <p>
                    {isRegister
                        ? "Register to get started"
                        : "Login to your workspace"}
                </p>

                {isRegister && (
                    <>
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            placeholder="Enter your name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </>
                )}

                <label>Email</label>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    name="password"
                    placeholder="Enter your password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                />

                {error && (
                    <p className="login-error">{error}</p>
                )}

                {success && (
                    <p className="login-success">{success}</p>
                )}

                <button type="submit" disabled={loading}>
                    {loading
                        ? "Please wait..."
                        : isRegister
                            ? "Register"
                            : "Login"}
                </button>

                <p>
                    {isRegister
                        ? "Already have an account?"
                        : "Don't have an account?"}

                    <span
                        className="auth-toggle"
                        onClick={() => {
                            setIsRegister(!isRegister);
                            setError("");
                            setSuccess("");
                        }}
                    >
                        {isRegister ? " Login" : " Register"}
                    </span>
                </p>

            </form>
        </div>
    );
}

export default Login;
