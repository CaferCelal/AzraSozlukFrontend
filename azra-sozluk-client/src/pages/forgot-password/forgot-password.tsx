import React, { useState, useEffect } from "react";
import "./forgot-password.css";
import Toast from "../../components/toast.tsx";
import AuthServices from "../../services/auth-services.tsx";
import { useNavigate } from "react-router-dom";
import FullScreenLoader from "../../components/full-screen-loader.tsx";

export default function ForgotPassword() {
    const [email, setEmail] = useState("");
    const [resetCode, setResetCode] = useState("");
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [emailSent, setEmailSent] = useState(false);
    const [countdown, setCountdown] = useState(30);
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const sendResetEmail = async () => {
        if (!email) {
            setToastMessage("Please enter your email address.");
            return;
        }

        setLoading(true);
        try {
            const response = await AuthServices.forgotPassword(email);

            if (response.isSucceeded) {
                setCountdown(30);
                setEmailSent(true);
                // No success toast here — per your request
            } else {
                const errorText = response.errorMessage ?? "Failed to send reset email.";
                setToastMessage(errorText);
            }
        } catch (error) {
            console.error("Unexpected error:", error);
            setToastMessage("An unexpected error occurred, sorry ://");
        } finally {
            setLoading(false);
        }
    };

    const verifyTokenAndNavigate = async () => {
        if (!resetCode) {
            setToastMessage("Please enter the reset code.");
            return;
        }

        setLoading(true);
        try {
            const response = await AuthServices.verifyToken(email, resetCode);

            if (response.isSucceeded) {
                navigate("/reset-password");
            } else {
                const errorText = response.errorMessage ?? "Invalid or expired token.";
                setToastMessage(errorText);
            }
        } catch (error) {
            console.error("Unexpected error:", error);
            setToastMessage("An unexpected error occurred, sorry ://");
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!emailSent) {
            await sendResetEmail();
        } else {
            await verifyTokenAndNavigate();
        }
    };

    useEffect(() => {
        if (!emailSent || countdown <= 0) return;

        const timer = setInterval(() => {
            setCountdown((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [emailSent, countdown]);

    return (
        <div className="forgot-password-background">
            <form className="forgot-password-container" onSubmit={handleSubmit} noValidate>
                <div className="middle">
                    <h2 className="header-text">
                        {emailSent ? "Please type the code in your email" : "Reset your password"}
                    </h2>
                    <img src="../../../public/logo.svg" alt="Logo" className="logo" />
                </div>

                {!emailSent && (
                    <div className="form-group">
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
                )}

                {emailSent && (
                    <div className="form-group">
                        <label htmlFor="resetCode">Password reset code</label>
                        <input
                            type="text"
                            id="resetCode"
                            placeholder="Enter the code from your email"
                            value={resetCode}
                            onChange={(e) => setResetCode(e.target.value)}
                            maxLength={20}
                        />
                    </div>
                )}

                <div className="bottom">
                    {emailSent && countdown > 0 && (
                        <div className="countdown-text">
                            Resend code in {countdown}...
                        </div>
                    )}
                    {emailSent && countdown === 0 && (
                        <div
                            className="countdown-text clickable"
                            onClick={sendResetEmail} // <-- only resend email here
                        >
                            Resend code
                        </div>
                    )}

                    <button
                        className="resetBtn"
                        type="submit"
                        disabled={loading} // disable button when loading
                    >
                        {emailSent ? "Verify code" : "Send email"}
                    </button>
                </div>
            </form>

            <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

            {loading && <FullScreenLoader />}
        </div>
    );
}
