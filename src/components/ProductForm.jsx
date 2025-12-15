import React, { useState } from 'react';
import api from '../services/api';
import { calcFine } from '../utils/calculations';

function ProductForm({ product, onClose }) {
  const [formData, setFormData] = useState(
    product || {
      name: '',
      category: 'Gold',
      type: '',
      grossWeight: '',
      purity: '',
      wastage: 0,
      makingCharge: 0,
      stoneWeight: 0,
      huid: '',
      description: '',
      pricePerGram: '',
      status: 'In Stock',
    }
  );
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (product) {
        await api.products.update(product._id, formData);
      } else {
        await api.products.create(formData);
      }
      onClose();
    } catch (err) {
      alert('Error saving product: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const fineWeight = formData.grossWeight && formData.purity 
    ? calcFine(parseFloat(formData.grossWeight), parseFloat(formData.purity))
    : 0;

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-6">
          {product ? 'Edit Product' : 'Add New Product'}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Product Name *</label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Category *</label>
              <select
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              >
                <option value="Gold">Gold</option>
                <option value="Silver">Silver</option>
                <option value="Diamond">Diamond</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Type</label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                placeholder="Ring, Necklace, etc."
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Gross Weight (g) *</label>
              <input
                type="number"
                step="0.001"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.grossWeight}
                onChange={(e) => setFormData({ ...formData, grossWeight: e.target.value })}
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Purity *</label>
              <input
                type="number"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.purity}
                onChange={(e) => setFormData({ ...formData, purity: e.target.value })}
                placeholder="916 for 22k"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Fine Weight (g)</label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded bg-gray-100"
                value={fineWeight}
                disabled
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Stone Weight (g)</label>
              <input
                type="number"
                step="0.001"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.stoneWeight}
                onChange={(e) => setFormData({ ...formData, stoneWeight: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Wastage (%)</label>
              <input
                type="number"
                step="0.01"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.wastage}
                onChange={(e) => setFormData({ ...formData, wastage: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Making Charge (₹)</label>
              <input
                type="number"
                step="0.01"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.makingCharge}
                onChange={(e) => setFormData({ ...formData, makingCharge: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Price Per Gram (₹)</label>
              <input
                type="number"
                step="0.01"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.pricePerGram}
                onChange={(e) => setFormData({ ...formData, pricePerGram: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">HUID</label>
              <input
                type="text"
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.huid}
                onChange={(e) => setFormData({ ...formData, huid: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Status</label>
              <select
                className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                <option value="In Stock">In Stock</option>
                <option value="Sold">Sold</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-amber-500"
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 bg-amber-600 text-white py-2 rounded hover:bg-amber-700 disabled:opacity-50"
            >
              {loading ? 'Saving...' : (product ? 'Update Product' : 'Add Product')}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-gray-300 text-gray-700 py-2 rounded hover:bg-gray-400"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductForm;