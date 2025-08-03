import React, { useState, useEffect } from "react";
import { Check, XCircle } from "lucide-react";
import "./sign-up.css";
import type {SignUpDto} from "../../models/auth/sign-up-dto.tsx";
import AuthServices from "../../services/auth-services.tsx";
import Toast from "../../components/toast.tsx";
import {useNavigate} from "react-router-dom";

export default function SignUp() {
    const navigate = useNavigate();

    const [signUpDto, setSignUpDto] = useState<SignUpDto>({
        userName: "",
        userEmail: "",
        userPassword: "",
    });

    const [password, setPassword] = useState("");
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [validations, setValidations] = useState({
        length: false,
        upper: false,
        lower: false,
        digit: false,
    });

    const rules = {
        length: (val: string) => val.length >= 8,
        upper: (val: string) => /[A-Z]/.test(val),
        lower: (val: string) => /[a-z]/.test(val),
        digit: (val: string) => /[0-9]/.test(val),
    };

    useEffect(() => {
        const result = {
            length: rules.length(password),
            upper: rules.upper(password),
            lower: rules.lower(password),
            digit: rules.digit(password),
        };
        setValidations(result);
    }, [password]);

    const navigateSignin = () => {
        navigate("/sign-in");
    }


    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        if (!Object.values(validations).every(Boolean)) {
            setToastMessage("Password does not meet all the requirements.");
            return;
        }

        try {
            const response = await AuthServices.signUp(signUpDto);

            if (response.isSucceeded) {
                setToastMessage("Sign up successful! Please check your email.");
                setSignUpDto({ userName: "", userEmail: "", userPassword: "" });
                setPassword("");
            } else {
                // Show API error message if present
                const errorText = response.errorMessage ?? "Something went wrong during sign up.";
                setToastMessage(errorText);
                console.error("Sign up error:", response);
            }
        } catch (error: any) {
            console.error("Unexpected error:", error);
            setToastMessage("Sign up failed. Please try again.");
        }
    }



    return (
            <div className="signup-background">

        <form id="login-form" className="signup-container" onSubmit={handleSubmit} noValidate>

            <div className="form-group" style={{ marginBottom: "1rem" }}>
                <label htmlFor="email">User Name</label>
                <input
                    type="text"
                    id="username"
                    placeholder="Enter your user name"
                    value={signUpDto.userName}
                    onChange={(e) => setSignUpDto(prev => ({ ...prev, userName: e.target.value }))}
                    required
                    maxLength={254}
                />
            </div>

            <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                    type="email"
                    id="email"
                    placeholder="Enter your email"
                    value={signUpDto.userEmail}
                    onChange={(e) => setSignUpDto(prev => ({ ...prev, userEmail: e.target.value }))}
                    required
                    maxLength={254}
                />
            </div>
            <div className="middle">

                <ul className="password-rules">
                    {["length", "lower", "upper", "digit"].map((rule) => {
                        const valid = validations[rule as keyof typeof validations];
                        return (
                            <li key={rule} id={`rule-${rule}`} className={valid ? "valid" : ""}>
                                {valid ? <Check color="#ffe6f0" size={16} /> : <XCircle color="#ffe6f0" size={16} />}
                                {rule === "length" && "At least 8 characters"}
                                {rule === "lower" && "At least one lowercase letter"}
                                {rule === "upper" && "At least one uppercase letter"}
                                {rule === "digit" && "At least one digit"}
                            </li>
                        );
                    })}
                </ul>
                <img src="../../../public/logo.svg" alt="Logo" className="logo" />
            </div>


            <div className="form-group">
                <label htmlFor="password" style={{marginTop:"0.5rem"}}>Password</label>
                <input
                    type="password"
                    id="password"
                    placeholder="Enter your password"
                    value={signUpDto.userPassword}
                    onChange={(e) => {
                        setSignUpDto(prev => ({ ...prev, userPassword: e.target.value }));
                        setPassword(e.target.value); // keep this for validation or remove password state if you want
                    }}
                    required
                    maxLength={40}
                />
            </div>

            <div className="bottom">
                <label className="already-have-an-account" onClick={navigateSignin}>Already have an account ?</label>
                <button className="loginBtn" type="submit">
                    Sign up
                </button>
            </div>

        </form>
            <Toast message={toastMessage} onClose={() => setToastMessage(null)} />
        </div>

    );
}
