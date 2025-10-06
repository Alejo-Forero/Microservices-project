import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe ser usado dentro de AuthProvider');
    }
    return context;
};

export const AuthProvider = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [currentUser, setCurrentUser] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Verificar si hay una sesión guardada
        const savedUser = sessionStorage.getItem('currentUser');
        if (savedUser) {
            setCurrentUser(savedUser);
            setIsAuthenticated(true);
        }
        setLoading(false);
    }, []);

    const login = (userId) => {
        setCurrentUser(userId);
        setIsAuthenticated(true);
        sessionStorage.setItem('currentUser', userId);
    };

    const logout = () => {
        setCurrentUser('');
        setIsAuthenticated(false);
        sessionStorage.removeItem('currentUser');
    };

    const value = {
        isAuthenticated,
        currentUser,
        login,
        logout,
        loading
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading">Cargando...</div>
            </div>
        );
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};