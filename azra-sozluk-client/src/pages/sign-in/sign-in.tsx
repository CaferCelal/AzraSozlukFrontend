import React, { useState } from "react";
import "./sign-in.css";
import Toast from "../../components/toast.tsx";
import AuthServices from "../../services/auth-services.tsx";
import type { SignInDto } from "../../models/auth/sign-in-dto.tsx";
import {useNavigate} from "react-router-dom";

export default function SignIn() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const navigate = useNavigate();

    const navigateSignup = () => {
        navigate("/sign-up");
    }

    const naviagateForgotPassword = () => {
        navigate("/forgot-password");
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (!email || !password) {
            setToastMessage("Please enter both email and password.");
            return;
        }

        const signInDto: SignInDto = {
            userEmail: email,
            userPassword: password,
        };

        try {
            const response = await AuthServices.signIn(signInDto);

            if (response.isSucceeded) {
                navigate("/dashboard");
            } else {
                setToastMessage(response.errorMessage ?? "Sign in failed.");
            }
        } catch (error) {
            console.error("Sign-in error:", error);
            setToastMessage("Failed to sign in. Please try again.");
        }
    }

    return (
        <div className="sign-in-page">

            <form id="login-form" className="signin-container" onSubmit={handleSubmit} noValidate>

                <div style={{ position: "relative" }}>
                    <img
                        src="../../../public/logo.svg"
                        alt="Logo"
                        className="logo"
                    />
                </div>

                <div className="form-group" style={{ marginBottom: "1rem" }}>
                    <label htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        maxLength={254}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="password" style={{ marginTop: "0.5rem" }}>Password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        maxLength={40}
                    />
                </div>

                <div className="bottom">
                    <label className="forgot-password" onClick={naviagateForgotPassword}>Forgot your password ?</label>
                    <button className="signin-button" type="submit">
                        Sign in
                    </button>
                </div>

                <p className="sign-up">
                    Don't have an account? <span onClick={navigateSignup}>Sign up</span>
                </p>
            </form>

            <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
        </div>
    );
}
