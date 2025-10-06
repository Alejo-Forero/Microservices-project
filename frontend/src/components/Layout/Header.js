import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const Header = () => {
    const { isAuthenticated, currentUser, logout } = useAuth();

    return (
        <header className="header">
            <div className="header-content">
                <div className="logo">
                    <h1>Sistema de Gestión</h1>
                </div>

                <nav className="nav">
                    {!isAuthenticated ? (
                        <div className="nav-links">
                            <Link to="/login" className="nav-link">Iniciar Sesión</Link>
                            <Link to="/register" className="nav-link">Registrarse</Link>
                        </div>
                    ) : (
                        <div className="nav-user">
                            <span className="welcome">Bienvenido, {currentUser}</span>
                            <button onClick={logout} className="logout-btn">
                                Cerrar Sesión
                            </button>
                        </div>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;