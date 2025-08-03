import {Navigate, Route, Routes} from "react-router-dom";
import SignUp from "./pages/sign-up/sign-up.tsx";
import SignIn from "./pages/sign-in/sign-in.tsx";
import React from "react";
import Dashboard from "./pages/dashboard/dashboard.tsx";
import ForgotPassword from "./pages/forgot-password/forgot-password.tsx";
import ResetPassword from "./pages/reset-password/reset-password.tsx";

const AppRoutes = () => {
    return (
        <>
            <Routes>
                <Route path="/sign-in" element={<SignIn />} />
                <Route path="/reset-password" element={<ResetPassword />} />
                <Route path="/forgot-password" element={<ForgotPassword />} />
                <Route path="/sign-up" element={<SignUp />} />
                <Route path="/dashboard" element={<Dashboard />} />


                <Route path="*" element={<Navigate to="/sign-in" replace />} />
            </Routes>
        </>
    );
};

export default AppRoutes;