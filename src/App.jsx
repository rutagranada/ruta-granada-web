import { useState } from 'react'
import './App.css'

function App() {
  const [activeSection, setActiveSection] = useState('home')

  const routes = [
    {
      id: 1,
      name: 'Albaicín Mágico',
      description: 'Descubre las calles empedradas y los rincones más encantadores del barrio más antiguo de Granada.',
      image: '🏘️'
    },
    {
      id: 2,
      name: 'Sacromonte Sagrado',
      description: 'Explora las cuevas históricas y la arquitectura única de este barrio legendario en las laderas de Granada.',
      image: '⛪'
    },
    {
      id: 3,
      name: 'Alhambra Eterna',
      description: 'Camina por los pasillos de la Alhambra y descubre la magia de la arquitectura islámica.',
      image: '🏰'
    },
    {
      id: 4,
      name: 'Naturaleza de Sierra Nevada',
      description: 'Rutas de senderismo por la sierra con vistas espectaculares y aire puro.',
      image: '⛰️'
    },
    {
      id: 5,
      name: 'Calles Desiertas',
      description: 'Descubre Granada en las horas mágicas cuando la ciudad parece irreal y mágica.',
      image: '🌙'
    },
    {
      id: 6,
      name: 'Rincones Fotogénicos',
      description: 'Los mejores lugares para capturar la belleza de Granada a través del objetivo.',
      image: '📸'
    }
  ]

  return (
    <>
      {/* Navegación */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">
            <span className="logo-icon">✨</span>
            <h1 className="logo-text">Ruta Granada</h1>
          </div>
          <ul className="nav-links">
            <li><button onClick={() => setActiveSection('home')} className={activeSection === 'home' ? 'active' : ''}>Inicio</button></li>
            <li><button onClick={() => setActiveSection('routes')} className={activeSection === 'routes' ? 'active' : ''}>Rutas</button></li>
            <li><button onClick={() => setActiveSection('about')} className={activeSection === 'about' ? 'active' : ''}>Sobre Mí</button></li>
            <li><button onClick={() => setActiveSection('contact')} className={activeSection === 'contact' ? 'active' : ''}>Contacto</button></li>
          </ul>
        </div>
      </nav>

      {/* Sección Hero */}
      {activeSection === 'home' && (
        <section className="hero-section">
          <div className="hero-content">
            <h2 className="hero-title">Los rincones con más magia de Granada</h2>
            <p className="hero-subtitle">Descubre la belleza de Granada a través de fotografía y contenido exclusivo</p>
            <div className="hero-buttons">
              <button className="btn btn-primary" onClick={() => setActiveSection('routes')}>Explorar Rutas</button>
              <a href="https://www.youtube.com/@rutagranada" target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Ver en YouTube</a>
            </div>
          </div>
          <div className="hero-emoji">✨</div>
        </section>
      )}

      {/* Sección de Rutas */}
      {activeSection === 'routes' && (
        <section className="routes-section">
          <h2>Nuestras Rutas</h2>
          <p className="section-subtitle">Explora los lugares más mágicos de Granada</p>
          <div className="routes-grid">
            {routes.map((route) => (
              <div key={route.id} className="route-card">
                <div className="route-icon">{route.image}</div>
                <h3>{route.name}</h3>
                <p>{route.description}</p>
                <a href="https://www.youtube.com/@rutagranada" target="_blank" rel="noopener noreferrer" className="route-link">Ver más →</a>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Sección Sobre Mí */}
      {activeSection === 'about' && (
        <section className="about-section">
          <div className="about-content">
            <h2>Sobre Ruta Granada</h2>
            <div className="about-text">
              <p>
                Soy un apasionado por la fotografía y la historia de Granada. Mi misión es mostrar los rincones más mágicos de mi ciudad y provincia a través de imágenes y contenido de calidad.
              </p>
              <p>
                Como docente, creo en el poder de la educación visual y en compartir el conocimiento sobre la arquitectura, historia y naturaleza de Granada. Cada fotografía cuenta una historia, y cada ruta es una aventura.
              </p>
              <p>
                A través de este sitio y mi canal de YouTube, comparto mis descubrimientos, rutas recomendadas y consejos para disfrutar al máximo de Granada.
              </p>
            </div>
            <div className="about-stats">
              <div className="stat">
                <h3>4.2K+</h3>
                <p>Seguidores en Instagram</p>
              </div>
              <div className="stat">
                <h3>399+</h3>
                <p>Publicaciones</p>
              </div>
              <div className="stat">
                <h3>∞</h3>
                <p>Pasión por Granada</p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Sección de Contacto */}
      {activeSection === 'contact' && (
        <section className="contact-section">
          <h2>Conecta Conmigo</h2>
          <p className="section-subtitle">Sígueme en mis redes sociales y canales</p>
          <div className="contact-links">
            <a href="https://www.instagram.com/rutagranada/" target="_blank" rel="noopener noreferrer" className="contact-card">
              <span className="contact-icon">📷</span>
              <h3>Instagram</h3>
              <p>@rutagranada</p>
            </a>
            <a href="https://www.youtube.com/@rutagranada" target="_blank" rel="noopener noreferrer" className="contact-card">
              <span className="contact-icon">📹</span>
              <h3>YouTube</h3>
              <p>Ruta Granada</p>
            </a>
            <a href="https://www.tiktok.com/@rutagranada" target="_blank" rel="noopener noreferrer" className="contact-card">
              <span className="contact-icon">🎵</span>
              <h3>TikTok</h3>
              <p>@rutagranada</p>
            </a>
            <a href="mailto:info@rutagranada.com" className="contact-card">
              <span className="contact-icon">✉️</span>
              <h3>Email</h3>
              <p>Contacto directo</p>
            </a>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <p>&copy; 2026 Ruta Granada. Todos los derechos reservados.</p>
          <p>Descubriendo la magia de Granada, un rincón a la vez.</p>
        </div>
      </footer>
    </>
  )
}

export default App
