// frontend/src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [hasToken, setHasToken] = useState(false);
    const [loading, setLoading] = useState(true);
    const [isTokenLoaded, setIsTokenLoaded] = useState(false);

    const checkTokenStatus = async () => {
        try {
            const { data } = await authService.getTokenStatus();
            setHasToken(data.hasToken);
        } catch (err) {
            setHasToken(false);
        } finally {
            setIsTokenLoaded(true);
        }
    };

    const fetchUser = async () => {
        try {
            const { data } = await authService.getSession();
            setUser(data);
            await checkTokenStatus();
        } catch (err) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async (credentials) => {
        const { data } = await authService.login(credentials);
        setUser(data);
        await checkTokenStatus();
        return data;
    };

    const register = async (userData) => {
        const { data } = await authService.register(userData);
        setUser(data);
        await checkTokenStatus();
        return data;
    };

    const logout = async () => {
        await authService.logout();
        setUser(null);
        setHasToken(false);
    };

    useEffect(() => {
        fetchUser();

        const handleUnauthorized = () => {
            setUser(null);
            setHasToken(false);
            if (window.location.pathname !== '/login' && window.location.pathname !== '/register') {
                window.location.href = '/login';
            }
        };

        window.addEventListener('unauthorized', handleUnauthorized);
        return () => window.removeEventListener('unauthorized', handleUnauthorized);
    }, []);

    return (
        <AuthContext.Provider value={{
            user,
            hasToken,
            loading,
            isTokenLoaded,
            login,
            logout,
            register,
            fetchUser,
            checkTokenStatus
        }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
