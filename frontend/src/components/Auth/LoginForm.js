import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authService } from '../../services/api';
import ResultMessage from '../Common/ResultMessage';

const LoginForm = () => {
    const [formData, setFormData] = useState({
        customerid: '',
        password: ''
    });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const { login } = useAuth();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);

        const response = await authService.login(formData);

        if (response.success && response.data.userCreated) {
            login(formData.customerid);
            setResult({ type: 'success', message: '¡Inicio de sesión exitoso!' });
        } else {
            setResult({
                type: 'error',
                message: 'Credenciales inválidas. Verifica tu usuario y contraseña.'
            });
        }

        setLoading(false);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>Iniciar Sesión</h2>
                    <p>Ingresa tus credenciales para acceder al sistema</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="customerid">ID de Usuario</label>
                        <input
                            type="text"
                            id="customerid"
                            name="customerid"
                            value={formData.customerid}
                            onChange={handleChange}
                            required
                            placeholder="Ingresa tu ID de usuario"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Contraseña</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            placeholder="Ingresa tu contraseña"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-full"
                        disabled={loading}
                    >
                        {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                    </button>
                </form>

                {result && <ResultMessage type={result.type} message={result.message} />}

                <div className="auth-footer">
                    <p>¿No tienes cuenta? <Link to="/register">Regístrate aquí</Link></p>
                </div>
            </div>
        </div>
    );
};

export default LoginForm;