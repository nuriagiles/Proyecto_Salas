import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function LoginPage() {
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(identifier.trim(), password);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    setError('');
    navigate('/lobby');
  };

  return (
    <div className="min-h-screen bg-[#0d081d] bg-[radial-gradient(circle_at_50%_0%,rgba(139,92,246,0.22)_0%,rgba(13,8,29,1)_65%)] flex flex-col items-center justify-center p-4 font-['Plus_Jakarta_Sans',sans-serif] text-slate-100 antialiased">
      
      <div className="mb-8 flex flex-col items-center text-center">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-violet-600 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/30">
            <svg
              className="w-6 h-6 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polygon points="12 2 21 7 21 17 12 22 3 17 3 7 12 2"></polygon>
              <line x1="12" y1="22" x2="12" y2="12"></line>
              <polyline points="21 7 12 12 3 7"></polyline>
            </svg>
          </div>
          <span className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            RiftLobby
          </span>
        </div>
        <p className="text-sm text-purple-200/70">
          Crea salas privadas y juega con tus amigos
        </p>
      </div>

      {/* Tarjeta principal */}
      <main className="w-full max-w-md bg-[#160f2e]/90 backdrop-blur-md border border-purple-500/20 rounded-3xl shadow-2xl shadow-black/60 p-7 sm:p-9">
        
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-white">¡Hola de nuevo!</h1>
          <p className="text-sm text-purple-200/60 mt-1">Inicia sesión para entrar a tu sala</p>
        </div>

        {/* Alerta si el usuario o contraseña fallan */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* Usuario o email */}
          <div>
            <label htmlFor="usuario" className="block text-sm font-medium text-purple-100 mb-1.5">
              Usuario o email
            </label>
            <input
              type="text"
              id="usuario"
              name="usuario"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              placeholder="jugador@riftlobby.gg"
              required
              className="w-full px-4 py-3 rounded-xl bg-[#0d081d]/80 border border-purple-400/20 text-white placeholder-purple-300/30 text-sm transition-all focus:outline-none focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-500/20"
            />
          </div>

          {/* Contraseña */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="password" className="block text-sm font-medium text-purple-100">
                Contraseña
              </label>
              <Link
                to="/recuperar-password"
                className="text-xs text-fuchsia-300 hover:text-fuchsia-200 transition-colors"
              >
                ¿Olvidaste tu contraseña?
              </Link>
            </div>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-xl bg-[#0d081d]/80 border border-purple-400/20 text-white placeholder-purple-300/30 text-sm transition-all focus:outline-none focus:border-fuchsia-400 focus:ring-2 focus:ring-fuchsia-500/20"
            />
          </div>

          {/* Botón principal */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 active:scale-[0.99] text-white font-semibold text-sm py-3.5 px-6 rounded-xl shadow-lg shadow-violet-600/25 transition-all duration-150 cursor-pointer"
          >
            Entrar
          </button>

        </form>

        {/* Enlace a registro */}
        <p className="mt-6 text-center text-sm text-purple-200/70">
          ¿Aún no tienes cuenta?{' '}
          <Link
            to="/registro"
            className="font-semibold text-fuchsia-300 hover:text-fuchsia-200 hover:underline transition-colors"
          >
            Regístrate gratis
          </Link>
        </p>

      </main>
    </div>
  );
}