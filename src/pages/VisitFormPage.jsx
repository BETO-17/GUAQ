import { useState } from 'react';
import imagenlogo from '../assets/images_log.png';

function VisitFormPage() {
  const [formData, setFormData] = useState({
    codigo: '',
    nombre: '',
    apellidos: '',
    motivo: ''
  });

  const [errores, setErrores] = useState({});
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errores[name]) setErrores({ ...errores, [name]: '' });
  };

  const validar = () => {
    const err = {};
    if (!formData.codigo.trim()) err.codigo = 'El código de estudiante es obligatorio';
    if (!formData.nombre.trim()) err.nombre = 'El nombre es obligatorio';
    if (!formData.apellidos.trim()) err.apellidos = 'Los apellidos son obligatorios';
    if (!formData.motivo.trim()) err.motivo = 'El motivo de visita es obligatorio';
    return err;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const erroresValidacion = validar();
    if (Object.keys(erroresValidacion).length > 0) {
      setErrores(erroresValidacion);
      return;
    }

   // console.log('Datos de visita:', formData);
    //setEnviado(true);
  //};

  // Crear objeto visita
    const nuevaVisita = {
      id: Date.now(),                            // identificador único
      codigo: formData.codigo.trim(),
      nombreCompleto: `${formData.nombre.trim()} ${formData.apellidos.trim()}`,
      motivo: formData.motivo.trim(),
      fechaHora: new Date().toLocaleString('es-PE', { 
        day: 'numeric', month: 'numeric', year: 'numeric',
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      }),
      estado: 'Pendiente'                       // estado inicial
    };

    // Guardar en localStorage
    const visitas = JSON.parse(localStorage.getItem('visitas') || '[]');
    visitas.push(nuevaVisita);
    localStorage.setItem('visitas', JSON.stringify(visitas));

    setEnviado(true);
  };


  const handleNuevoRegistro = () => {
    setFormData({ codigo: '', nombre: '', apellidos: '', motivo: '' });
    setErrores({});
    setEnviado(false);
  };

  if (enviado) {
    return (
      <div className="form-exito">
        <h2>¡Registro exitoso!</h2>
        <p>La visita ha sido registrada correctamente.</p>
        <button onClick={handleNuevoRegistro}>Registrar otra visita</button>
        <p><a href="/">Volver al inicio</a></p>
      </div>
    );
  }

  return (
    <div className="formulario-visita">
      <h1>Registrar Visita</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="campo">
          <label htmlFor="codigo">Código de Estudiante</label>
          <input id="codigo" name="codigo" value={formData.codigo} onChange={handleChange} placeholder="Ej: 2024001" />
          {errores.codigo && <span className="error">{errores.codigo}</span>}
        </div>
        <div className="campo">
          <label htmlFor="nombre">Nombre</label>
          <input id="nombre" name="nombre" value={formData.nombre} onChange={handleChange} placeholder="Nombre" />
          {errores.nombre && <span className="error">{errores.nombre}</span>}
        </div>
        <div className="campo">
          <label htmlFor="apellidos">Apellidos</label>
          <input id="apellidos" name="apellidos" value={formData.apellidos} onChange={handleChange} placeholder="Apellidos" />
          {errores.apellidos && <span className="error">{errores.apellidos}</span>}
        </div>
        <div className="campo">
          <label htmlFor="motivo">Motivo de Visita</label>
          <textarea id="motivo" name="motivo" rows="4" value={formData.motivo} onChange={handleChange} placeholder="Describe el motivo de tu visita" />
          {errores.motivo && <span className="error">{errores.motivo}</span>}
        </div>
        <button type="submit">Registrar Visita</button>
      </form>
    </div>
  );
}

export default VisitFormPage;