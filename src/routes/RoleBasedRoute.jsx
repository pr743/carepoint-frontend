import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const RoleBasedRoute = ({ allowedRoles }) => {
    const { user, loading, isAuthenticated } = useAuth();

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <p className="text-slate-600">
                    Loading dashboard...
                </p>
            </div>
        );
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (!allowedRoles.includes(user?.role)) {
        if (user?.role === "OWNER") {
            return <Navigate to="/owner/dashboard" replace />;
        }

        if (user?.role === "ADMIN") {
            return <Navigate to="/admin/dashboard" replace />;
        }

        if (user?.role === "SUPPORT") {
            return <Navigate to="/support/dashboard" replace />;
        }

        if (user?.role === "CUSTOMER") {
            return <Navigate to="/customer/dashboard" replace />;
        }

        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
};

export default RoleBasedRoute;
