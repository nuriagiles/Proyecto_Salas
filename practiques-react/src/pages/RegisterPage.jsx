import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function RegisterPage() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const result = register(username.trim(), email.trim(), password);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate('/lobby');
  };

  return (
    <div className="min-h-screen bg-[#0d081d] flex flex-col items-center justify-center p-4 text-slate-100">
      <main className="w-full max-w-md bg-[#160f2e]/90 border border-purple-500/20 rounded-3xl p-7 sm:p-9">
        <h1 className="text-2xl font-bold text-white mb-2">Crear cuenta</h1>
        <p className="text-sm text-purple-200/60 mb-6">Únete a RiftLobby y crea tus salas</p>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-purple-100 mb-1">
              Nombre de usuario
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Ej: Kairo_99"
              required
              className="w-full px-4 py-3 rounded-xl bg-[#0d081d]/80 border border-purple-400/20 text-white text-sm"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-purple-100 mb-1">
              Correo electrónico
            </label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="jugador@riftlobby.gg"
              required
              className="w-full px-4 py-3 rounded-xl bg-[#0d081d]/80 border border-purple-400/20 text-white text-sm"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-purple-100 mb-1">
              Contraseña
            </label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full px-4 py-3 rounded-xl bg-[#0d081d]/80 border border-purple-400/20 text-white text-sm"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-semibold text-sm py-3.5 rounded-xl cursor-pointer"
          >
            Registrarse
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-purple-200/70">
          ¿Ya tienes cuenta?{' '}
          <Link to="/" className="font-semibold text-fuchsia-300 hover:underline">
            Inicia sesión
          </Link>
        </p>
      </main>
    </div>
  );
}
