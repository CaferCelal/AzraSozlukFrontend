import React, { useState, useEffect } from "react";
import { Check, XCircle } from "lucide-react";
import "./reset-password.css";
import AuthServices from "../../services/auth-services.tsx";
import { useNavigate } from "react-router-dom";

export default function ResetPassword() {
    const navigate = useNavigate();

    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [validations, setValidations] = useState({
        length: false,
        upper: false,
        lower: false,
        digit: false,
        match: false,
    });

    const rules = {
        length: (val: string) => val.length >= 8,
        upper: (val: string) => /[A-Z]/.test(val),
        lower: (val: string) => /[a-z]/.test(val),
        digit: (val: string) => /[0-9]/.test(val),
        match: (val: string, confirmVal: string) => val === confirmVal && val.length > 0,
    };

    useEffect(() => {
        setValidations({
            length: rules.length(password),
            upper: rules.upper(password),
            lower: rules.lower(password),
            digit: rules.digit(password),
            match: rules.match(password, confirmPassword),
        });
    }, [password, confirmPassword]);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        if (!Object.values(validations).every(Boolean)) {
            alert("Password does not meet all the requirements.");
            return;
        }

        try {
            const result = await AuthServices.resetPassword(password);
            if (result.isSucceeded) {
                navigate("/dashboard");
            } else {
                alert(`Failed to reset password: ${result.errorMessage ?? "Unknown error"}`);
            }
        } catch (error) {
            alert("An unexpected error occurred during password reset.");
            console.error(error);
        }
    }


    return (
        <div className="reset-password-background">
            <form
                id="reset-password-form"
                className="reset-password-container"
                onSubmit={handleSubmit}
                noValidate
            >
                <div className="middle">
                    <ul className="password-rules">
                        {(["length", "lower", "upper", "digit", "match"] as (keyof typeof validations)[]).map((rule) => {
                            const valid = validations[rule];
                            return (
                                <li key={rule} id={`rule-${rule}`} className={valid ? "valid" : ""}>
                                    {valid ? <Check color="#ffe6f0" size={16} /> : <XCircle color="#ffe6f0" size={16} />}
                                    {rule === "length" && "At least 8 characters"}
                                    {rule === "lower" && "At least one lowercase letter"}
                                    {rule === "upper" && "At least one uppercase letter"}
                                    {rule === "digit" && "At least one digit"}
                                    {rule === "match" && "Passwords must match"}
                                </li>
                            );
                        })}
                    </ul>
                    <img src="../../../public/logo.svg" alt="Logo" className="logo" />
                </div>

                <div className="form-group">
                    <label htmlFor="password" style={{ marginTop: "0.5rem" }}>
                        New Password
                    </label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Enter your new password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        maxLength={40}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="confirm-password" style={{ marginTop: "0.5rem" }}>
                        Confirm Password
                    </label>
                    <input
                        type="password"
                        id="confirm-password"
                        placeholder="Confirm your new password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        maxLength={40}
                    />
                </div>

                <div className="bottom">
                    <button className="resetBtn" type="submit">
                        Confirm password
                    </button>
                </div>
            </form>
        </div>
    );
}
