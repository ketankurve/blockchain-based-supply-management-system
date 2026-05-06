const API_BASE = 'http://localhost:5001/api';

export const api = {
    login: async (id, pass) => fetch(`${API_BASE}/auth/login`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id, pass })
    }).then(r => r.ok ? r.json() : Promise.reject()),
    
    register: async (userData) => fetch(`${API_BASE}/auth/register`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(userData)
    }).then(r => r.ok ? r.json() : Promise.reject()),

    getUsers: async () => fetch(`${API_BASE}/auth/users`).then(r => r.json()),
    
    assignLogistics: async (supplierId, logisticsId) => fetch(`${API_BASE}/auth/logistics`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ supplierId, logisticsId })
    }).then(r => r.json()),

    getProducts: async () => fetch(`${API_BASE}/products`).then(r => r.json()),
    
    addProduct: async (prodData) => fetch(`${API_BASE}/products`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(prodData)
    }).then(r => r.json()),
    
    updateProductAuth: async (productId, authList) => fetch(`${API_BASE}/products/${productId}/authorize`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ authorizedSuppliers: authList })
    }).then(r => r.json()),

    procureProduct: async (data) => {
        const response = await fetch(`${API_BASE}/products/procure`, {
            method: 'POST', 
            headers: { 'Content-Type': 'application/json' }, 
            body: JSON.stringify(data)
        });
        if (!response.ok) {
            throw await response.json(); 
        }
        return response.json();
    },

    // 👇 THIS IS THE MISSING FUNCTION 👇
    updateProduct: async (productId, name, retail) => fetch(`${API_BASE}/products/${productId}`, {
        method: 'PUT', 
        headers: { 'Content-Type': 'application/json' }, 
        body: JSON.stringify({ name, retail })
    }).then(r => r.json()),
    
    getOrders: async () => fetch(`${API_BASE}/orders`).then(r => r.json()),
    
    createOrder: async (orderData) => fetch(`${API_BASE}/orders`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(orderData)
    }).then(r => r.json()),
    
    updateOrderStatus: async (orderId, status, location, logisticsId, deliveryPersonId) => fetch(`${API_BASE}/orders/${orderId}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status, location, logisticsId, deliveryPersonId })
    }).then(r => r.json()),

    getLedger: async () => fetch(`${API_BASE}/ledger`).then(r => r.json()),
};