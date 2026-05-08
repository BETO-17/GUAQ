import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [usuario, setUsuario] = useState(null);

  // Al cargar, verifica si hay sesión guardada
  useEffect(() => {
    const stored = localStorage.getItem('empleado');
    if (stored) {
      setUsuario(JSON.parse(stored));
    }
  }, []);

  // Registrar nuevo empleado
  const registrar = (datos) => {
    // Guardar en localStorage (simula base de datos)
    const empleados = JSON.parse(localStorage.getItem('empleados') || '[]');
    // Verifica si ya existe el email
    if (empleados.find(e => e.email === datos.email)) {
      return { error: 'El email ya está registrado.' };
    }
    const nuevoEmpleado = { ...datos, id: Date.now() };
    empleados.push(nuevoEmpleado);
    localStorage.setItem('empleados', JSON.stringify(empleados));
    // Opcional: iniciar sesión automáticamente
    setUsuario(nuevoEmpleado);
    localStorage.setItem('empleado', JSON.stringify(nuevoEmpleado));
    return { success: true };
  };

  // Iniciar sesión
  const login = (email, password) => {
    const empleados = JSON.parse(localStorage.getItem('empleados') || '[]');
    const empleado = empleados.find(
      e => e.email === email && e.password === password
    );
    if (!empleado) {
      return { error: 'Credenciales incorrectas.' };
    }
    setUsuario(empleado);
    localStorage.setItem('empleado', JSON.stringify(empleado));
    return { success: true };
  };

  // Cerrar sesión
  const logout = () => {
    setUsuario(null);
    localStorage.removeItem('empleado');
  };

  const value = { usuario, registrar, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);