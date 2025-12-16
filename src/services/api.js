const API_BASE = 'https://stockmanagement-backend-09ph.onrender.com/api';

const api = {
  async request(endpoint, options = {}) {
    const token = localStorage.getItem('token');
    const headers = {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
      ...options.headers,
    };

    const response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      headers,
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.message || 'Request failed');
    return data;
  },

  auth: {
    login: (email, password) => api.request('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
    register: (name, email, password) => api.request('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),
  },

  products: {
    getAll: () => api.request('/products'),
    create: (data) => api.request('/products', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    update: (id, data) => api.request(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: (id) => api.request(`/products/${id}`, { method: 'DELETE' }),
  },

  parties: {
    getAll: () => api.request('/parties'),
    create: (data) => api.request('/parties', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    update: (id, data) => api.request(`/parties/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: (id) => api.request(`/parties/${id}`, { method: 'DELETE' }),
  },

  ledger: {
    getAll: (partyId) => api.request(`/ledger${partyId ? `?partyId=${partyId}` : ''}`),
    create: (data) => api.request('/ledger', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  },

  invoices: {
    getAll: (partyId) => api.request(`/invoices${partyId ? `?partyId=${partyId}` : ''}`),
    create: (data) => api.request('/invoices', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  },
};

export default api;