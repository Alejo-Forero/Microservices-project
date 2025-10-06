import React, { useState } from 'react';
import { customerService } from '../../services/api';
import ResultMessage from '../Common/ResultMessage';

const SearchCustomer = () => {
    const [customerId, setCustomerId] = useState('');
    const [loading, setLoading] = useState(false);
    const [customer, setCustomer] = useState(null);
    const [result, setResult] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        setCustomer(null);

        const response = await customerService.findById(customerId);

        if (response.success && response.data) {
            setCustomer(response.data);
            setResult({ type: 'success', message: 'Cliente encontrado exitosamente' });
        } else {
            setResult({ type: 'error', message: 'Cliente no encontrado' });
        }

        setLoading(false);
    };

    return (
        <div className="section">
            <h3>Buscar Cliente</h3>

            <form onSubmit={handleSubmit} className="form">
                <div className="form-group">
                    <label htmlFor="customerId">ID del Cliente</label>
                    <input
                        type="text"
                        id="customerId"
                        value={customerId}
                        onChange={(e) => setCustomerId(e.target.value)}
                        required
                        placeholder="Ingresa el ID del cliente"
                    />
                </div>

                <button
                    type="submit"
                    className="btn btn-info"
                    disabled={loading}
                >
                    {loading ? 'Buscando...' : 'Buscar Cliente'}
                </button>
            </form>

            {result && <ResultMessage type={result.type} message={result.message} />}

            {customer && (
                <div className="customer-details">
                    <h4>Información del Cliente</h4>
                    <div className="details-grid">
                        <div className="detail-item">
                            <strong>Documento:</strong> {customer.document}
                        </div>
                        <div className="detail-item">
                            <strong>Nombre:</strong> {customer.firstname} {customer.lastname}
                        </div>
                        <div className="detail-item">
                            <strong>Email:</strong> {customer.email}
                        </div>
                        <div className="detail-item">
                            <strong>Teléfono:</strong> {customer.phone}
                        </div>
                        <div className="detail-item">
                            <strong>Dirección:</strong> {customer.address}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchCustomer;