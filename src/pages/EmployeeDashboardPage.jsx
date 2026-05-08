import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Navigate, Link } from 'react-router-dom';

function EmployeeDashboardPage() {
  const { usuario, logout } = useAuth();
  const [visitas, setVisitas] = useState([]);
  const [busqueda, setBusqueda] = useState('');
  const [resultadoBusqueda, setResultadoBusqueda] = useState(null); // para búsqueda individual

  // Cargar visitas desde localStorage al entrar
  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('visitas') || '[]');
    setVisitas(stored);
  }, []);

  // Función para cambiar estado de una visita (Pendiente ↔ Atendido)
  const toggleEstado = (id) => {
    const actualizadas = visitas.map(visita =>
      visita.id === id
        ? { ...visita, estado: visita.estado === 'Pendiente' ? 'Atendido' : 'Pendiente' }
        : visita
    );
    setVisitas(actualizadas);
    localStorage.setItem('visitas', JSON.stringify(actualizadas));
  };

  // Búsqueda por código exacto
  const handleBuscar = () => {
    if (!busqueda.trim()) {
      setResultadoBusqueda(null);
      return;
    }
    const encontrada = visitas.find(v => v.codigo === busqueda.trim());
    setResultadoBusqueda(encontrada || 'no_encontrado');
  };

  // Limpiar búsqueda
  const limpiarBusqueda = () => {
    setBusqueda('');
    setResultadoBusqueda(null);
  };

  // Filtrar visitas para la tabla (si no hay búsqueda activa, mostramos todas)
  const visitasMostradas = resultadoBusqueda
    ? (resultadoBusqueda === 'no_encontrado' ? [] : [resultadoBusqueda])
    : visitas;

  // Estadísticas
  const total = visitas.length;
  const pendientes = visitas.filter(v => v.estado === 'Pendiente').length;
  const atendidos = visitas.filter(v => v.estado === 'Atendido').length;

  if (!usuario) {
    return <Navigate to="/empleado/login" replace />;
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Panel de Empleado</h2>
        <p>Bienvenido, <strong>{usuario.nombre}</strong> ({usuario.email})</p>
        <button onClick={logout} className="btn btn-logout">Cerrar sesión</button>
      </div>

      {/* Tarjetas de resumen */}
      <div className="stats-cards">
        <div className="stat-card">
          <h3>Total visitas</h3>
          <span className="stat-number">{total}</span>
        </div>
        <div className="stat-card pendientes">
          <h3>Pendientes</h3>
          <span className="stat-number">{pendientes}</span>
        </div>
        <div className="stat-card atendidos">
          <h3>Atendidos</h3>
          <span className="stat-number">{atendidos}</span>
        </div>
      </div>

      {/* Buscador */}
      <div className="buscador">
        <h3>Buscar por Código</h3>
        <div className="buscador-inputs">
          <input
            type="text"
            placeholder="Código estudiante"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />
          <button onClick={handleBuscar} className="btn">Buscar</button>
          <button onClick={limpiarBusqueda} className="btn btn-secondary">Mostrar todas</button>
        </div>
      </div>

      {/* Tabla de visitas */}
      <div className="tabla-container">
        <h3>Visitas Registradas</h3>
        {visitasMostradas.length === 0 ? (
          <p className="sin-visitas">
            {resultadoBusqueda === 'no_encontrado' 
              ? 'No se encontró ninguna visita con ese código.' 
              : 'No hay visitas registradas aún.'}
          </p>
        ) : (
          <table className="tabla-visitas">
            <thead>
              <tr>
                <th>Código</th>
                <th>Nombre Completo</th>
                <th>Motivo</th>
                <th>Fecha y Hora</th>
                <th>Estado</th>
                <th>Acción</th>
              </tr>
            </thead>
            <tbody>
              {visitasMostradas.map(visita => (
                <tr key={visita.id}>
                  <td>{visita.codigo}</td>
                  <td>{visita.nombreCompleto}</td>
                  <td>{visita.motivo}</td>
                  <td>{visita.fechaHora}</td>
                  <td className={`estado ${visita.estado.toLowerCase()}`}>
                    {visita.estado}
                  </td>
                  <td>
                    <button 
                      onClick={() => toggleEstado(visita.id)}
                      className={`btn-toggle ${visita.estado === 'Pendiente' ? 'marcar-atendido' : 'marcar-pendiente'}`}
                    >
                      {visita.estado === 'Pendiente' ? 'Marcar Atendido' : 'Marcar Pendiente'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      <p style={{ marginTop: '2rem' }}>
        <Link to="/">Volver al inicio público</Link>
      </p>
    </div>
  );
}

export default EmployeeDashboardPage;