import { useEffect, useState } from 'react';
import api from '../services/api';
import type { Table } from '../types';

export default function GerirMesas() {
  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState(true);
  const [newName, setNewName] = useState('');
  const [editingTable, setEditingTable] = useState<Table | null>(null);
  const [editName, setEditName] = useState('');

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
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    try {
      await api.post('/tables', { name: newName.trim() });
      setNewName('');
      fetchTables();
    } catch (error) {
      console.error('Erro ao adicionar mesa:', error);
    }
  };

  const handleEdit = (table: Table) => {
    setEditingTable(table);
    setEditName(table.name);
  };

  const handleSaveEdit = async () => {
    if (!editingTable || !editName.trim()) return;

    try {
      await api.put(`/tables/${editingTable.id}`, { name: editName.trim() });
      setEditingTable(null);
      setEditName('');
      fetchTables();
    } catch (error) {
      console.error('Erro ao editar mesa:', error);
    }
  };

  const handleDelete = async (table: Table) => {
    if (table.status === 'occupied') {
      alert('Não é possível eliminar uma mesa ocupada. Feche a conta primeiro.');
      return;
    }
    if (!confirm(`Tem a certeza que deseja eliminar "${table.name}"?`)) return;

    try {
      await api.delete(`/tables/${table.id}`);
      fetchTables();
    } catch (error) {
      console.error('Erro ao eliminar mesa:', error);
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
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Gerir Mesas</h2>

      {/* Formulário para nova mesa */}
      <div className="bg-white rounded-xl shadow p-6 mb-6">
        <h3 className="text-lg font-semibold text-gray-700 mb-4">Adicionar Nova Mesa</h3>
        <form onSubmit={handleAdd} className="flex gap-3">
          <input
            type="text"
            placeholder='Número da mesa (ex: "Mesa 2")'
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            required
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-amber-500"
          />
          <button
            type="submit"
            className="bg-amber-700 hover:bg-amber-800 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
          >
            Adicionar
          </button>
        </form>
      </div>

      {/* Lista de mesas */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left px-4 py-3 text-sm font-medium text-gray-500">Nome</th>
              <th className="text-center px-4 py-3 text-sm font-medium text-gray-500">Estado</th>
              <th className="text-right px-4 py-3 text-sm font-medium text-gray-500 w-40">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {tables.map((table) => (
              <tr key={table.id} className="hover:bg-gray-50">
                <td className="px-4 py-3">
                  {editingTable?.id === table.id ? (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="px-3 py-1 border border-gray-300 rounded focus:outline-none focus:border-amber-500"
                        autoFocus
                      />
                      <button
                        onClick={handleSaveEdit}
                        className="text-green-600 hover:text-green-800 text-sm font-medium"
                      >
                        Guardar
                      </button>
                      <button
                        onClick={() => setEditingTable(null)}
                        className="text-gray-500 hover:text-gray-700 text-sm"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <span className="font-medium text-gray-800">{table.name}</span>
                  )}
                </td>
                <td className="px-4 py-3 text-center">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      table.status === 'free'
                        ? 'bg-green-100 text-green-800'
                        : 'bg-red-100 text-red-800'
                    }`}
                  >
                    {table.status === 'free' ? 'Livre' : 'Ocupada'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  {editingTable?.id !== table.id && (
                    <>
                      <button
                        onClick={() => handleEdit(table)}
                        className="text-blue-600 hover:text-blue-800 text-sm mr-3"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(table)}
                        className="text-red-600 hover:text-red-800 text-sm"
                      >
                        Eliminar
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {tables.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">Nenhuma mesa configurada.</p>
        </div>
      )}
    </div>
  );
}
