import React, { useState } from 'react';
import { orderService } from '../../services/api';
import ResultMessage from '../Common/ResultMessage';

const UpdateOrder = () => {
    const [formData, setFormData] = useState({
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

        const response = await orderService.updateStatus(formData);

        if (response.success && response.data.orderStatusUpdated) {
            setResult({ type: 'success', message: '¡Estado del pedido actualizado exitosamente!' });
            setFormData({
                orderID: '',
                status: ''
            });
        } else {
            setResult({
                type: 'error',
                message: `Error al actualizar estado: ${response.error}`
            });
        }

        setLoading(false);
    };

    return (
        <div className="section">
            <h3>Actualizar Estado del Pedido</h3>

            <form onSubmit={handleSubmit} className="form">
                <div className="form-group">
                    <label htmlFor="orderID">ID del Pedido</label>
                    <input
                        type="text"
                        id="orderID"
                        name="orderID"
                        value={formData.orderID}
                        onChange={handleChange}
                        required
                        placeholder="ID del pedido a actualizar"
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="status">Nuevo Estado</label>
                    <select
                        id="status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Seleccionar nuevo estado</option>
                        <option value="Received">Recibido</option>
                        <option value="In progress">En progreso</option>
                        <option value="Sended">Enviado</option>
                    </select>
                </div>

                <button
                    type="submit"
                    className="btn btn-warning"
                    disabled={loading}
                >
                    {loading ? 'Actualizando...' : 'Actualizar Estado'}
                </button>
            </form>

            {result && <ResultMessage type={result.type} message={result.message} />}
        </div>
    );
};

export default UpdateOrder;
