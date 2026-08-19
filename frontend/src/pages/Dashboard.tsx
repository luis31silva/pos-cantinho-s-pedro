import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import type { Table } from '../types';

export default function Dashboard() {
  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchTables = async () => {
    try {
      const response = await api.get('/tables');
      setTables(response.data);
    } catch (error) {
      console.error('Erro ao carregar mesas:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTables();
    const interval = setInterval(fetchTables, 10000);
    return () => clearInterval(interval);
  }, []);

  const createTemporaryTable = async () => {
    const name = prompt('Nome da mesa temporária:');
    if (!name?.trim()) return;

    try {
      const response = await api.post('/tables', {
        name: name.trim(),
        is_temporary: true,
      });
      fetchTables();
      navigate(`/mesa/${response.data.id}`);
    } catch (error) {
      console.error('Erro ao criar mesa temporária:', error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <p className="text-gray-500 text-lg">A carregar mesas...</p>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Mapa de Mesas</h2>
        <div className="flex items-center gap-4">
          <button
            onClick={createTemporaryTable}
            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
          >
            + Mesa temporária
          </button>
          <div className="flex gap-4 text-sm">
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-green-500"></span> Livre
            </span>
            <span className="flex items-center gap-1">
              <span className="w-3 h-3 rounded-full bg-red-500"></span> Ocupada
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {tables.map((table) => (
          <button
            key={table.id}
            onClick={() => navigate(`/mesa/${table.id}`)}
            className={`p-6 rounded-xl border-2 transition-all hover:scale-105 hover:shadow-lg relative ${
              table.status === 'free'
                ? 'bg-green-50 border-green-300 hover:border-green-500'
                : 'bg-red-50 border-red-300 hover:border-red-500'
            }`}
          >
            {table.is_temporary && (
              <span className="absolute top-2 right-2 bg-blue-100 text-blue-700 text-xs px-1.5 py-0.5 rounded-full font-medium">
                temp
              </span>
            )}
            <div className="text-center">
              <div
                className={`text-4xl mb-2 ${
                  table.status === 'free' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                🪑
              </div>
              <h3 className="font-semibold text-gray-800 text-lg">{table.name}</h3>
              <p
                className={`text-sm mt-1 font-medium ${
                  table.status === 'free' ? 'text-green-600' : 'text-red-600'
                }`}
              >
                {table.status === 'free' ? 'Livre' : 'Ocupada'}
              </p>
              {table.active_order && (
                <p className="text-sm text-gray-500 mt-1">
                  {table.active_order.items.length} itens •{' '}
                  <span className="font-semibold">
                    {Number(table.active_order.total).toFixed(2)}€
                  </span>
                </p>
              )}
            </div>
          </button>
        ))}
      </div>

      {tables.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Nenhuma mesa configurada.</p>
          <p className="text-gray-400 mt-1">
            Vá a "Gerir Mesas" para adicionar mesas.
          </p>
        </div>
      )}
    </div>
  );
}
