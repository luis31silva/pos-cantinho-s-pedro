import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import type { Order, Product, Table } from '../types';

export default function Mesa() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [table, setTable] = useState<Table | null>(null);
  const [order, setOrder] = useState<Order | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [tableRes, orderRes, productsRes] = await Promise.all([
        api.get(`/tables/${id}`),
        api.get(`/tables/${id}/order`),
        api.get('/products'),
      ]);
      setTable(tableRes.data);
      setOrder(orderRes.data);
      setProducts(productsRes.data);

      // Extrair categorias únicas
      const cats = [...new Set(productsRes.data.map((p: Product) => p.category))] as string[];
      setCategories(cats);
    } catch (error) {
      console.error('Erro ao carregar dados:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const addItem = async (productId: number) => {
    try {
      const response = await api.post(`/orders/${order!.id}/items`, {
        product_id: productId,
      });
      setOrder(response.data);
    } catch (error) {
      console.error('Erro ao adicionar item:', error);
    }
  };

  const removeItem = async (itemId: number) => {
    try {
      const response = await api.delete(`/orders/${order!.id}/items/${itemId}`);
      if (response.data.order === null) {
        setOrder(null);
        navigate('/');
      } else {
        setOrder(response.data);
      }
    } catch (error) {
      console.error('Erro ao remover item:', error);
    }
  };

  const updateQuantity = async (itemId: number, quantity: number) => {
    if (quantity < 1) return;
    try {
      const response = await api.put(`/orders/${order!.id}/items/${itemId}`, {
        quantity,
      });
      setOrder(response.data);
    } catch (error) {
      console.error('Erro ao atualizar quantidade:', error);
    }
  };

  const closeOrder = async () => {
    if (!order) return;
    if (!confirm('Tem a certeza que deseja fechar esta conta?')) return;

    try {
      await api.post(`/orders/${order.id}/close`);
      navigate('/');
    } catch (error) {
      console.error('Erro ao fechar conta:', error);
    }
  };

  const filteredProducts =
    selectedCategory === 'Todas'
      ? products
      : products.filter((p) => p.category === selectedCategory);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500 text-lg">A carregar...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/')}
            className="text-gray-500 hover:text-gray-700 text-xl"
          >
            ← 
          </button>
          <h2 className="text-2xl font-bold text-gray-800">{table?.name}</h2>
        </div>
        {order && order.items.length > 0 && (
          <button
            onClick={closeOrder}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
          >
            Fechar Conta ({Number(order.total).toFixed(2)}€)
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conta atual */}
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="text-lg font-semibold text-gray-700 mb-3 border-b pb-2">
            Conta
          </h3>
          {order && order.items.length > 0 ? (
            <>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-2 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="font-medium text-gray-800">{item.product.name}</p>
                      <p className="text-sm text-gray-500">
                        {Number(item.unit_price).toFixed(2)}€ cada
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full transition-colors"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center bg-gray-200 hover:bg-gray-300 rounded-full transition-colors"
                      >
                        +
                      </button>
                      <span className="w-16 text-right font-semibold text-gray-700">
                        {Number(item.subtotal).toFixed(2)}€
                      </span>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="ml-2 text-red-500 hover:text-red-700 text-lg"
                        title="Remover"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="border-t mt-4 pt-3 flex justify-between items-center">
                <span className="text-lg font-semibold text-gray-700">Total:</span>
                <span className="text-2xl font-bold text-amber-800">
                  {Number(order.total).toFixed(2)}€
                </span>
              </div>
            </>
          ) : (
            <p className="text-gray-400 text-center py-8">
              Nenhum item na conta. Adicione produtos à direita.
            </p>
          )}
        </div>

        {/* Lista de produtos */}
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="text-lg font-semibold text-gray-700 mb-3 border-b pb-2">
            Adicionar Produto
          </h3>

          {/* Filtro por categoria */}
          <div className="flex flex-wrap gap-2 mb-4">
            <button
              onClick={() => setSelectedCategory('Todas')}
              className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                selectedCategory === 'Todas'
                  ? 'bg-amber-700 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              Todas
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === cat
                    ? 'bg-amber-700 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid de produtos */}
          <div className="grid grid-cols-2 gap-2 max-h-96 overflow-y-auto">
            {filteredProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => addItem(product.id)}
                className="p-3 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg text-left transition-colors"
              >
                <p className="font-medium text-gray-800 text-sm">{product.name}</p>
                <p className="text-amber-700 font-semibold">{Number(product.price).toFixed(2)}€</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
