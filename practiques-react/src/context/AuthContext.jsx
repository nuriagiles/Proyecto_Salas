import { createContext, useContext, useState } from 'react';
import { mockUsers } from '../models/userModel';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  //Lista de usuarios (carga los guardados en localStorage o usa los mockUsers por defecto)
  const [usersList, setUsersList] = useState(() => {
    const savedUsers = localStorage.getItem('riftlobby_users_list');
    return savedUsers ? JSON.parse(savedUsers) : mockUsers;
  });

  //Usuario que tiene la sesion iniciada actualmente
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('riftlobby_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  //Funcion pa iniciar sesion
  const login = (identifier, password) => {
    const foundUser = usersList.find(
      (u) =>
        (u.username.toLowerCase() === identifier.toLowerCase() ||
          u.email.toLowerCase() === identifier.toLowerCase()) &&
        u.password === password
    );

    if (!foundUser) {
      return { ok: false, message: 'Usuario o contraseña incorrectos.' };
    }

    const { password: _, ...safeUser } = foundUser;
    setUser(safeUser);
    localStorage.setItem('riftlobby_user', JSON.stringify(safeUser));
    return { ok: true };
  };

  //funcion pa registrar un nuevo usuario
  const register = (username, email, password) => {
    const exists = usersList.some(
      (u) =>
        u.username.toLowerCase() === username.toLowerCase() ||
        u.email.toLowerCase() === email.toLowerCase()
    );

    if (exists) {
      return { ok: false, message: 'El nombre de usuario o el correo ya están en uso.' };
    }

    const newUser = {
      id: String(Math.floor(100000 + Math.random() * 900000)),
      username,
      email,
      password,
      role: 'player',
      presence: 'online',
      avatar: { initial: username[0].toUpperCase(), frameColor: 'fuchsia' },
    };

    const updatedUsers = [...usersList, newUser];
    setUsersList(updatedUsers);
    localStorage.setItem('riftlobby_users_list', JSON.stringify(updatedUsers));

    //Inicia sesion automaticamente
    const { password: _, ...safeUser } = newUser;
    setUser(safeUser);
    localStorage.setItem('riftlobby_user', JSON.stringify(safeUser));

    return { ok: true };
  };

  //Funcion para cerrar session
  const logout = () => {
    setUser(null);
    localStorage.removeItem('riftlobby_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);