import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService } from '../../services/api';
import ResultMessage from '../Common/ResultMessage';

const RegisterForm = () => {
    const [formData, setFormData] = useState({
        customerid: '',
        password: '',
        confirmPassword: ''
    });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setResult({ type: 'error', message: 'Las contraseñas no coinciden' });
            return;
        }

        setLoading(true);
        setResult(null);

        const response = await authService.register({
            customerid: formData.customerid,
            password: formData.password
        });

        if (response.success) {
            setResult({
                type: 'success',
                message: '¡Usuario registrado exitosamente! Ahora puedes iniciar sesión.'
            });
            setTimeout(() => navigate('/login'), 2000);
        } else {
            setResult({
                type: 'error',
                message: `Error al registrar usuario: ${response.error}`
            });
        }

        setLoading(false);
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <h2>Crear Cuenta</h2>
                    <p>Regístrate para acceder al sistema</p>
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
                            placeholder="Ingresa un ID de usuario único"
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
                            placeholder="Ingresa una contraseña"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirmar Contraseña</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            required
                            placeholder="Confirma tu contraseña"
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary btn-full"
                        disabled={loading}
                    >
                        {loading ? 'Registrando...' : 'Crear Cuenta'}
                    </button>
                </form>

                {result && <ResultMessage type={result.type} message={result.message} />}

                <div className="auth-footer">
                    <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión aquí</Link></p>
                </div>
            </div>
        </div>
    );
};

export default RegisterForm;