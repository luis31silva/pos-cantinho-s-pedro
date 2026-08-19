import { useEffect, useState } from 'react';
import api from '../services/api';
import type { Product } from '../types';

export default function Produtos() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({ name: '', price: '', category: '' });

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products');
      setProducts(response.data);
    } catch (error) {
      console.error('Erro ao carregar produtos:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const data = {
      name: formData.name,
      price: parseFloat(formData.price),
      category: formData.category || 'Geral',
    };

    try {
      if (editingProduct) {
        await api.put(`/products/${editingProduct.id}`, data);
      } else {
        await api.post('/products', data);
      }
      setShowForm(false);
      setEditingProduct(null);
      setFormData({ name: '', price: '', category: '' });
      fetchProducts();
    } catch (error) {
      console.error('Erro ao guardar produto:', error);
    }
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: String(product.price),
      category: product.category,
    });
    setShowForm(true);
  };

  const handleDelete = async (product: Product) => {
    if (!confirm(`Tem a certeza que deseja eliminar "${product.name}"?`)) return;

    try {
      await api.delete(`/products/${product.id}`);
      fetchProducts();
    } catch (error) {
      console.error('Erro ao eliminar produto:', error);
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
    setFormData({ name: '', price: '', category: '' });
  };

  // Agrupar por categoria
  const groupedProducts = products.reduce(
    (acc, product) => {
      if (!acc[product.category]) {
        acc[product.category] = [];
      }
      acc[product.category].push(product);
      return acc;
    },
    {} as Record<string, Product[]>
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500 text-lg">A carregar produtos...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Catálogo de Produtos</h2>
        <button
          onClick={() => setShowForm(true)}
          className="bg-amber-700 hover:bg-amber-800 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
        >
          + Novo Produto
        </button>
      </div>

      {/* Formulário */}
      {showForm && (
        <div className="bg-white rounded-xl shadow p-6 mb-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-4">
            {editingProduct ? 'Editar Produto' : 'Novo Produto'}
          </h3>
          <form onSubmit={handleSubmit} className="flex flex-wrap gap-4">
            <input
              type="text"
              placeholder="Nome do produto"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
              className="flex-1 min-w-48 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
            />
            <input
              type="number"
              step="0.01"
              min="0"
              placeholder="Preço (€)"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              required
              className="w-32 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
            />
            <input
              type="text"
              placeholder="Categoria"
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-40 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
              >
                {editingProduct ? 'Guardar' : 'Adicionar'}
              </button>
              <button
                type="button"
                onClick={handleCancel}
                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-semibold transition-colors"
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Lista de produtos por categoria */}
      {Object.entries(groupedProducts).map(([category, categoryProducts]) => (
        <div key={category} className="mb-6">
          <h3 className="text-lg font-semibold text-gray-600 mb-3">{category}</h3>
          <div className="bg-white rounded-xl shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Nome</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-gray-500">Preço</th>
                  <th className="text-right px-4 py-3 text-sm font-medium text-gray-500 w-32">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {categoryProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-800">{product.name}</td>
                    <td className="px-4 py-3 text-right text-amber-700 font-semibold">
                      {Number(product.price).toFixed(2)}€
                    </td>
                    <td className="px-4 py-3 text-right">
                      <button
                        onClick={() => handleEdit(product)}
                        className="text-blue-600 hover:text-blue-800 text-sm mr-3"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(product)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}

      {products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Nenhum produto no catálogo.</p>
          <p className="text-gray-400 mt-1">Clique em "+ Novo Produto" para começar.</p>
        </div>
      )}
    </div>
  );
}
