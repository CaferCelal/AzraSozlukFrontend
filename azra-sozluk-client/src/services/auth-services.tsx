import Config from "./config.tsx";
import type { SignUpDto } from "../models/auth/sign-up-dto.tsx";

const domain = Config.DOMAIN;
const defaultErrorMessage = Config.DEFAULT_ERROR_MESSAGE;

const AuthServices = {
    async signUp(data: SignUpDto): Promise<{ isSucceeded: boolean; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/auth/sign-up`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const errorData = await response.json();
                return { isSucceeded: false, errorMessage: errorData.message ?? null };
            }

            return { isSucceeded: true };
        } catch (error) {
            console.error("Sign up failed", error);
            return { isSucceeded: false, errorMessage: defaultErrorMessage };
        }
    },

    async signIn(data: SignUpDto): Promise<{ isSucceeded: boolean; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/auth/sign-in`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(data),
            });

            if (!response.ok) {
                const errorData = await response.json();
                return { isSucceeded: false, errorMessage: errorData.message ?? null };
            }

            return { isSucceeded: true };
        } catch (error) {
            console.error("Sign in failed", error);
            return { isSucceeded: false, errorMessage: defaultErrorMessage };
        }
    },

    async signOut(): Promise<{ isSucceeded: boolean; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/auth/sign-out`, {
                method: "POST",
                credentials: "include"
            });

            if (!response.ok) {
                const errorData = await response.json();
                return { isSucceeded: false, errorMessage: errorData.message ?? null };
            }

            return { isSucceeded: true };
        } catch (error) {
            console.error("Sign out failed", error);
            return { isSucceeded: false, errorMessage: defaultErrorMessage };
        }
    },

    async forgotPassword(userEmail: string): Promise<{ isSucceeded: boolean; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/auth/forgot-password`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({ userEmail }),
            });

            if (!response.ok) {
                const errorData = await response.json();

                let message = "Unknown error.";

                if (Array.isArray(errorData)) {
                    // errorData is directly an array of strings
                    message = errorData.join("\n");
                } else if (errorData && typeof errorData === "object" && Array.isArray(errorData.data)) {
                    // fallback if errorData has data property
                    message = errorData.data.join("\n");
                } else if (errorData && typeof errorData === "object" && typeof errorData.data === "string") {
                    message = errorData.data;
                } else if (typeof errorData === "string") {
                    message = errorData;
                }

                return { isSucceeded: false, errorMessage: message };
            }


            return { isSucceeded: true };
        } catch (error) {
            console.error("Forgot password request failed", error);
            return { isSucceeded: false, errorMessage: defaultErrorMessage };
        }
    },

    async verifyToken(userEmail: string, userToken: string): Promise<{ isSucceeded: boolean; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/auth/verify-token`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({ userEmail, userToken }),
            });

            if (!response.ok) {
                const errorData = await response.json();

                let message = "Unknown error.";

                if (Array.isArray(errorData)) {
                    message = errorData.join("\n");
                } else if (errorData && typeof errorData === "object" && Array.isArray(errorData.data)) {
                    message = errorData.data.join("\n");
                } else if (errorData && typeof errorData === "object" && typeof errorData.data === "string") {
                    message = errorData.data;
                } else if (typeof errorData === "string") {
                    message = errorData;
                }

                return { isSucceeded: false, errorMessage: message };
            }

            return { isSucceeded: true };
        } catch (error) {
            console.error("Verify token request failed", error);
            return { isSucceeded: false, errorMessage: defaultErrorMessage };
        }
    },


    async resetPassword(newPassword: string): Promise<{ isSucceeded: boolean; errorMessage?: string }> {
        try {
            const response = await fetch(`${domain}/api/auth/reset-password`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify({ newPassword }),
            });

            if (!response.ok) {
                const errorData = await response.json();

                let message = "Unknown error.";

                if (Array.isArray(errorData)) {
                    message = errorData.join("\n");
                } else if (errorData && typeof errorData === "object" && Array.isArray(errorData.data)) {
                    message = errorData.data.join("\n");
                } else if (errorData && typeof errorData === "object" && typeof errorData.data === "string") {
                    message = errorData.data;
                } else if (typeof errorData === "string") {
                    message = errorData;
                }

                return { isSucceeded: false, errorMessage: message };
            }

            return { isSucceeded: true };
        } catch (error) {
            console.error("Reset password request failed", error);
            return { isSucceeded: false, errorMessage: defaultErrorMessage };
        }
    }

};

export default AuthServices;
