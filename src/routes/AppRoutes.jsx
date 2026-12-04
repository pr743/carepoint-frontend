
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import HomePage from "../features/Home/HomePage";
import RegisterPage from "../features/auth/RegisterPage";
import LoginPage from "../features/auth/LoginPage";
import ProtectedRoute from "../features/auth/ProtectedRoute";
import RoleBasedRoute from "./RoleBasedRoute";


import SupportDashboard from "../support/pages/SupportDashboard";
import AdminDashboard from "../admin/pages/AdminDashboard";
import CustomerDashboard from "../customer/pages/CustomerDashboard";
import OwnerDashboard from "../owner/pages/OwnerDashboard";



const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>


                <Route path="/" element={<HomePage />} />

                <Route path="/register" element={<RegisterPage />} />
                <Route path="/login" element={<LoginPage />} />


                <Route element={<ProtectedRoute />}>


                    <Route element={<RoleBasedRoute allowedRoles={["ADMIN"]} />}>
                        <Route
                            path="/admin/dashboard"
                            element={<AdminDashboard />}
                        />
                    </Route>


                    <Route element={<RoleBasedRoute allowedRoles={["SUPPORT"]} />}>
                        <Route
                            path="/support/dashboard"
                            element={<SupportDashboard />}
                        />
                    </Route>


                    <Route element={<RoleBasedRoute allowedRoles={["CUSTOMER"]} />}>
                        <Route
                            path="/customer/dashboard"
                            element={<CustomerDashboard />}
                        />
                    </Route>

                    <Route element={<RoleBasedRoute allowedRoles={["OWNER"]} />}>
                        <Route
                            path="/owner/dashboard"
                            element={<OwnerDashboard />}
                        />
                    </Route>

                </Route>


                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </BrowserRouter>
    );
};

export default AppRoutes;
