import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage'; 

function LobbyPreview() {
  const { user, logout } = useAuth();
  return (
    <div className="min-h-screen bg-[#0b0618] text-white flex flex-col items-center justify-center gap-4">
      <h1 className="text-2xl font-bold">Bienvenido al Lobby, {user.username}</h1>
      <p className="text-fuchsia-300">Rol detectado: {user.role.toUpperCase()}</p>
      <button onClick={logout} className="px-4 py-2 bg-rose-600 rounded-xl cursor-pointer">
        Cerrar sesión
      </button>
    </div>
  );
}

function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/" replace />;
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LoginPage />} />
        
          <Route path="/registro" element={<RegisterPage />} />

          <Route
            path="/lobby"
            element={
              <ProtectedRoute>
                <LobbyPreview />
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;