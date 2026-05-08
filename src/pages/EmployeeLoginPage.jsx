import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function EmployeeLoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Completa todos los campos.');
      return;
    }
    const resultado = login(email, password);
    if (resultado.error) {
      setError(resultado.error);
    } else {
      navigate('/empleado/dashboard');
    }
  };

  return (
    <div className="form-container">
      <h2>Iniciar Sesión - Empleado</h2>
      <form onSubmit={handleSubmit}>
        <div className="campo">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="campo">
          <label>Contraseña</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {error && <p className="error">{error}</p>}
        <button type="submit">Ingresar</button>
      </form>
      <p className="enlace">
        ¿No tienes cuenta? <Link to="/empleado/registro">Regístrate</Link>
      </p>
    </div>
  );
}

export default EmployeeLoginPage;