import React, { useState } from 'react';
import { orderService } from '../../services/api';
import ResultMessage from '../Common/ResultMessage';

const CreateOrder = () => {
    const [formData, setFormData] = useState({
        customerid: '',
        orderID: '',
        status: ''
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

        const response = await orderService.create(formData);

        if (response.success && response.data.orderCreated) {
            setResult({ type: 'success', message: '¡Pedido creado exitosamente!' });
            setFormData({
                customerid: '',
                orderID: '',
                status: ''
            });
        } else {
            setResult({
                type: 'error',
                message: `Error al crear pedido: ${response.error}`
            });
        }

        setLoading(false);
    };

    return (
        <div className="section">
            <h3>Crear Nuevo Pedido</h3>

            <form onSubmit={handleSubmit} className="form">
                <div className="form-row">
                    <div className="form-group">
                        <label htmlFor="customerid">ID del Cliente</label>
                        <input
                            type="text"
                            id="customerid"
                            name="customerid"
                            value={formData.customerid}
                            onChange={handleChange}
                            required
                            placeholder="ID del cliente"
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="orderID">ID del Pedido</label>
                        <input
                            type="text"
                            id="orderID"
                            name="orderID"
                            value={formData.orderID}
                            onChange={handleChange}
                            required
                            placeholder="ID único del pedido"
                        />
                    </div>
                </div>

                <div className="form-group">
                    <label htmlFor="status">Estado del Pedido</label>
                    <select
                        id="status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Seleccionar estado</option>
                        <option value="Received">Recibido</option>
                        <option value="In progress">En progreso</option>
                        <option value="Sended">Enviado</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="btn btn-success"
                    disabled={loading}
                >
                    {loading ? 'Creando...' : 'Crear Pedido'}
                </button>
            </form>

            {result && <ResultMessage type={result.type} message={result.message} />}
        </div>
    );
};

export default CreateOrder;