import React, { useState } from 'react';
import { orderService } from '../../services/api';
import ResultMessage from '../Common/ResultMessage';

const SearchOrders = () => {
    const [customerId, setCustomerId] = useState('');
    const [loading, setLoading] = useState(false);
    const [orders, setOrders] = useState([]);
    const [result, setResult] = useState(null);

    const getStatusClass = (status) => {
        switch (status.toLowerCase()) {
            case 'received':
                return 'status-received';
            case 'in progress':
                return 'status-progress';
            case 'sended':
                return 'status-sent';
            default:
                return '';
        }
    };

    const getStatusIcon = (status) => {
        switch (status.toLowerCase()) {
            case 'received':
                return '';
            case 'in progress':
                return '';
            case 'sended':
                return '';
            default:
                return '';
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setResult(null);
        setOrders([]);

        const response = await orderService.findByCustomerId(customerId);

        if (response.success && response.data && response.data.length > 0) {
            setOrders(response.data);
            setResult({
                type: 'success',
                message: `Se encontraron ${response.data.length} pedido(s)`
            });
        } else {
            setResult({
                type: 'error',
                message: 'No se encontraron pedidos para este cliente'
            });
        }

        setLoading(false);
    };

    return (
        <div className="section">
            <h3>Buscar Pedidos por Cliente</h3>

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
                    {loading ? 'Buscando...' : 'Buscar Pedidos'}
                </button>
            </form>

            {result && <ResultMessage type={result.type} message={result.message} />}

            {orders.length > 0 && (
                <div className="orders-list">
                    <h4>Pedidos Encontrados</h4>
                    <div className="orders-grid">
                        {orders.map((order, index) => (
                            <div key={index} className={`order-card ${getStatusClass(order.status)}`}>
                                <div className="order-header">
                                    <span className="order-icon">{getStatusIcon(order.status)}</span>
                                    <h5>Pedido #{order.orderID}</h5>
                                </div>
                                <div className="order-details">
                                    <p><strong>Cliente:</strong> {order.customerid}</p>
                                    <p><strong>Estado:</strong> {order.status}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default SearchOrders;