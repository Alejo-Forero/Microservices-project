import React, { useState } from 'react';
import { customerService } from '../../services/api';
import ResultMessage from '../Common/ResultMessage';

const CreateCustomer = () => {
    const [formData, setFormData] = useState({
        document: '',
        firstname: '',
        lastname: '',
        address: '',
        phone: '',
        email: ''
    });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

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

        const response = await customerService.create(formData);

        if (response.success && response.data.createCustomerValid) {
            setResult({ type: 'success', message: '¡Cliente creado exitosamente!' });
            setFormData({
                document: '',
                firstname: '',
                lastname: '',
                address: '',
                phone: '',
                email: ''
            });
        } else {
            setResult({
                type: 'error',
                message: `Error al crear cliente: ${response.error}`
            });
        }

        setLoading(false);
    };

    return (
        <div className="section">
            <h3>Crear Nuevo Cliente</h3>

            <form onSubmit={handleSubmit} className="form">
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="document">Documento</label>
                        <input
                            type="text"
                            id="document"
                            name="document"
                            value={formData.document}
                            onChange={handleChange}
                            required
                            placeholder="Número de documento"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            placeholder="correo@ejemplo.com"
                        />
                    </div>
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="firstname">Nombres</label>
                        <input
                            type="text"
                            id="firstname"
                            name="firstname"
                            value={formData.firstname}
                            onChange={handleChange}
                            required
                            placeholder="Nombres"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="lastname">Apellidos</label>
                        <input
                            type="text"
                            id="lastname"
                            name="lastname"
                            value={formData.lastname}
                            onChange={handleChange}
                            required
                            placeholder="Apellidos"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="address">Dirección</label>
                    <input
                        type="text"
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                        placeholder="Dirección completa"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="phone">Teléfono</label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        placeholder="Número de teléfono"
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-success"
                    disabled={loading}
                >
                    {loading ? 'Creando...' : 'Crear Cliente'}
                </button>
            </form>

            {result && <ResultMessage type={result.type} message={result.message} />}
        </div>
    );
};

export default CreateCustomer;