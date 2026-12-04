import {
    useEffect,
    useState,
} from "react";

import AuthContext from "./AuthContextValue";
import authService from "../../services/authService";

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkAuthentication = async () => {
            try {
                const currentUser =
                    await authService.getCurrentUser();

                setUser(currentUser);
            } catch (error) {
                setUser(null);

                if (!error.response) {
                    console.error(
                        "Authentication check failed:",
                        error
                    );
                }
            } finally {
                setLoading(false);
            }
        };

        checkAuthentication();
    }, []);

    const login = async (username, password) => {
        const response = await authService.login(
            username,
            password
        );

        setUser(response.user);
        return response;
    };

    const logout = async () => {
        await authService.logout();
        setUser(null);
    };

    const value = {
        user,
        loading,
        isAuthenticated: Boolean(user),
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
