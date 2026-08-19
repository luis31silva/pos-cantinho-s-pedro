import { Outlet, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Layout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-amber-800 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold">O Cantinho do S. Pedro</h1>
            <nav className="flex gap-2 ml-6">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  `px-3 py-1 rounded text-sm font-medium transition-colors ${
                    isActive ? 'bg-amber-900 text-white' : 'text-amber-100 hover:bg-amber-700'
                  }`
                }
              >
                Mesas
              </NavLink>
              <NavLink
                to="/produtos"
                className={({ isActive }) =>
                  `px-3 py-1 rounded text-sm font-medium transition-colors ${
                    isActive ? 'bg-amber-900 text-white' : 'text-amber-100 hover:bg-amber-700'
                  }`
                }
              >
                Produtos
              </NavLink>
              <NavLink
                to="/gerir-mesas"
                className={({ isActive }) =>
                  `px-3 py-1 rounded text-sm font-medium transition-colors ${
                    isActive ? 'bg-amber-900 text-white' : 'text-amber-100 hover:bg-amber-700'
                  }`
                }
              >
                Gerir Mesas
              </NavLink>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-amber-200 text-sm">{user?.name}</span>
            <button
              onClick={logout}
              className="bg-amber-900 hover:bg-amber-950 px-3 py-1 rounded text-sm transition-colors"
            >
              Sair
            </button>
          </div>
        </div>
      </header>
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}
