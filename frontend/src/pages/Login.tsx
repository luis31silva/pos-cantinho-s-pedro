import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      await login(pin);
      navigate('/');
    } catch {
      setError('PIN inválido. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const handlePinButton = (digit: string) => {
    if (pin.length < 6) {
      setPin(pin + digit);
    }
  };

  const handleClear = () => {
    setPin('');
    setError('');
  };

  const handleBackspace = () => {
    setPin(pin.slice(0, -1));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-amber-800">O Cantinho do S. Pedro</h1>
          <p className="text-gray-500 mt-1">Introduza o PIN para entrar</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              type="password"
              value={pin}
              readOnly
              placeholder="••••"
              className="w-full text-center text-3xl tracking-[0.5em] py-3 border-2 border-gray-200 rounded-lg bg-gray-50 focus:outline-none focus:border-amber-500"
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm text-center mb-4">{error}</p>
          )}

          {/* Teclado numérico */}
          <div className="grid grid-cols-3 gap-2 mb-4">
            {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
              <button
                key={digit}
                type="button"
                onClick={() => handlePinButton(digit)}
                className="py-4 text-xl font-semibold bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                {digit}
              </button>
            ))}
            <button
              type="button"
              onClick={handleClear}
              className="py-4 text-sm font-semibold bg-red-100 hover:bg-red-200 text-red-700 rounded-lg transition-colors"
            >
              Limpar
            </button>
            <button
              type="button"
              onClick={() => handlePinButton('0')}
              className="py-4 text-xl font-semibold bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              0
            </button>
            <button
              type="button"
              onClick={handleBackspace}
              className="py-4 text-sm font-semibold bg-yellow-100 hover:bg-yellow-200 text-yellow-700 rounded-lg transition-colors"
            >
              ←
            </button>
          </div>

          <button
            type="submit"
            disabled={pin.length < 4 || loading}
            className="w-full py-3 bg-amber-700 hover:bg-amber-800 text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'A entrar...' : 'Entrar'}
          </button>
        </form>
      </div>
    </div>
  );
}
