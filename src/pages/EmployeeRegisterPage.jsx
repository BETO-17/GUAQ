import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function EmployeeRegisterPage() {
  const { registrar } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    nombre: '',
    email: '',
    password: '',
    confirmar: ''
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
    setSuccess('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.nombre || !form.email || !form.password || !form.confirmar) {
      setError('Todos los campos son obligatorios.');
      return;
    }
    if (form.password !== form.confirmar) {
      setError('Las contraseñas no coinciden.');
      return;
    }
    const resultado = registrar({
      nombre: form.nombre,
      email: form.email,
      password: form.password
    });
    if (resultado.error) {
      setError(resultado.error);
    } else {
      setSuccess('Registro exitoso. Redirigiendo...');
      setTimeout(() => navigate('/empleado/dashboard'), 1500);
    }
  };

  return (
    <div className="form-container">
      <h2>Registro de Empleado</h2>
      <form onSubmit={handleSubmit}>
        <div className="campo">
          <label>Nombre completo</label>
          <input name="nombre" value={form.nombre} onChange={handleChange} />
        </div>
        <div className="campo">
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} />
        </div>
        <div className="campo">
          <label>Contraseña</label>
          <input name="password" type="password" value={form.password} onChange={handleChange} />
        </div>
        <div className="campo">
          <label>Confirmar contraseña</label>
          <input name="confirmar" type="password" value={form.confirmar} onChange={handleChange} />
        </div>
        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}
        <button type="submit">Registrarse</button>
      </form>
      <p className="enlace">
        ¿Ya tienes cuenta? <Link to="/empleado/login">Inicia sesión</Link>
      </p>
    </div>
  );
}

export default EmployeeRegisterPage;