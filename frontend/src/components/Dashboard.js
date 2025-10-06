import React, { useState } from 'react';
import CreateCustomer from './Customer/CreateCustomer';
import SearchCustomer from './Customer/SearchCustomer';
import CreateOrder from './Order/CreateOrder';
import UpdateOrder from './Order/UpdateOrder';
import SearchOrders from './Order/SearchOrders';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('customer-create');

    const tabs = [
        { id: 'customer-create', label: 'Crear Cliente', component: CreateCustomer },
        { id: 'customer-search', label: 'Buscar Cliente', component: SearchCustomer },
        { id: 'order-create', label: 'Crear Pedido', component: CreateOrder },
        { id: 'order-update', label: 'Actualizar Pedido', component: UpdateOrder },
        { id: 'order-search', label: 'Buscar Pedidos', component: SearchOrders }
    ];

    const ActiveComponent = tabs.find(tab => tab.id === activeTab)?.component;

    return (
        <div className="dashboard">
            <div className="dashboard-header">
                <h2>Panel de Control</h2>
                <p>Gestiona clientes y pedidos del sistema</p>
            </div>

            <div className="dashboard-tabs">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`tab ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <div className="dashboard-content">
                {ActiveComponent && <ActiveComponent />}
            </div>
        </div>
    );
};

export default Dashboard;