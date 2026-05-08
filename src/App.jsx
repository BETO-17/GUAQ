import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import { AuthProvider } from './context/AuthContext'; 
import VisitFormPage from './pages/VisitFormPage';
import EmployeeRegisterPage from './pages/EmployeeRegisterPage';
import EmployeeLoginPage from './pages/EmployeeLoginPage';
import EmployeeDashboardPage from './pages/EmployeeDashboardPage';  

import './App.css';

function App() {
  return (
    <AuthProvider> 
      <div className="app-container">
        {/* Podrías añadir un header o footer común aquí */}
        <main>
          {/* Routes define qué componente se renderiza según la URL */}
          <Routes>
            <Route path="/" element={<HomePage />} />        {/* Página de inicio con QR */}
            <Route path="/registro" element={<VisitFormPage />} /> {/* Formulario de visita */}
            {/* Rutas para empleados */}
            <Route path="/empleado/registro" element={<EmployeeRegisterPage />} /> {/* Registro de empleados */}
            <Route path="/empleado/login" element={<EmployeeLoginPage />} /> {/* Inicio de sesión de empleados */}  
            <Route path="/empleado/dashboard" element={<EmployeeDashboardPage />} /> {/* Panel de empleados */}

            {/* Agrega aquí futuras rutas, ej: <Route path="/admin" element={<AdminPage />} /> */}
          </Routes>
        </main>
      </div>
    </AuthProvider>
  );
}

export default App;