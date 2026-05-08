import { QRCodeSVG } from 'qrcode.react';
import { Routes, Route } from 'react-router-dom';
import { Link } from 'react-router-dom';
// Ajusta esta ruta según tu imagen. Si no tienes la imagen todavía,
// puedes comentar esta línea y la etiqueta <img> temporalmente.
import institucionLogo from '../assets/logo-institucion.png';

function HomePage() {
  const formularioURL = "https://divorce-profiles-roughly-healthy.trycloudflare.com/registro";
  return ( 
    <div className="home-page">
      {/* Imagen de presentación de la institución */}
      <div className="hero-image">
        <img
          src={institucionLogo}
          alt="Institución"
          style={{ maxWidth: '300px', marginBottom: '2rem' }}
        />
      </div>
      <p style={{ marginTop: '2rem' }}>
      ¿Eres empleado? <Link to="/empleado/login">Inicia sesión aquí</Link>
      </p>
      <h1>Sistema de Registro de Visitas</h1>
      <div className="qr-section">
        <h2>Código QR de Acceso</h2>
        <p>Escanee este código para acceder al formulario de registro</p>
        <QRCodeSVG
          value={formularioURL}
          size={200}
          level="H"
          includeMargin
        />
        <p style={{ marginTop: '1rem' }}>
          <a href="/registro">Ir al formulario manualmente</a>
        </p>
      </div>
    </div>
  );
}

export default HomePage;