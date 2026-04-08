import React, { useState } from 'react';
import './App.css';
import clareamentoImg from './assets/imags/clareament.jpg.png';
import implanteImg from './assets/imags/implantedentario.jpg.png';
import lentesImg from './assets/imags/lentes.jpg.png';
import ortodontiaImg from './assets/imags/ordontia.jpg.png';
import odontologiaDigitalImg from './assets/imags/ordontologiadigital.jpg.png';
import logoImg from './assets/imags/logo.png.png';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [servicesOffset, setServicesOffset] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const services = [
    { id: 1, image: lentesImg, title: 'Lentes de Contato' },
    { id: 2, image: implanteImg, title: 'Implantes Dentários' },
    { id: 3, image: clareamentoImg, title: 'Clareamento Dental' },
    { id: 4, image: ortodontiaImg, title: 'Ortodontia Invisível' },
    { id: 5, image: odontologiaDigitalImg, title: 'Odontologia Digital' },
  ];

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const nextServices = () => {
    if (servicesOffset < services.length - 3) {
      setServicesOffset(servicesOffset + 1);
    }
  };

  const prevServices = () => {
    if (servicesOffset > 0) {
      setServicesOffset(servicesOffset - 1);
    }
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="header">
        <div className="header-container">
          <div className="header-left">
            <img src={logoImg} alt="Thomas Maciel" className="logo-img" />
          </div>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <span className={mobileMenuOpen ? 'hamburger open' : 'hamburger'}>
              <span></span>
              <span></span>
              <span></span>
            </span>
          </button>
          <nav className={`nav ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            <button onClick={() => { scrollToSection('results'); setMobileMenuOpen(false); }} className="nav-link">Resultados</button>
            <button onClick={() => { scrollToSection('about'); setMobileMenuOpen(false); }} className="nav-link">Sobre</button>
            <button onClick={() => { scrollToSection('services'); setMobileMenuOpen(false); }} className="nav-link">Serviços</button>
            <button onClick={() => { scrollToSection('testimonials'); setMobileMenuOpen(false); }} className="nav-link">Depoimentos</button>
            <button onClick={() => { scrollToSection('location'); setMobileMenuOpen(false); }} className="nav-link">Contato</button>
            <button className="cta-button-small mobile-cta" onClick={() => window.open('https://wa.me/5585994268705?text=Olá,%20vim%20pelo%20site%20e%20quero%20agendar%20uma%20avaliação.', '_blank')}>Agendar</button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <p className="hero-subtitle"> odontologia de excelência</p>
            <h1 className="hero-title">Sorrisos perfeitos para<br />pacientes exigentes</h1>
            <p className="hero-description">
              Transformamos sorrisos com tecnologia de ponta e atendimento personalizado. 
              Cada detalhe é pensado para proporcionar a experiência odontológica que você merece.
            </p>
            <button className="cta-button" onClick={() => window.open('https://wa.me/5585994268705?text=Olá,%20vim%20pelo%20site%20e%20quero%20agendar%20uma%20avaliação.', '_blank')}>Agendar avaliação</button>
          </div>
          <div className="hero-image">
            <img src="/images/hero.jpg.png" alt="Dentista" className="hero-img" />
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="results">
        <div className="section-container">
          <div className="section-header">
            <p className="section-subtitle">Transformações</p>
            <h2 className="section-title">Resultados Reais</h2>
            <div className="gold-line"></div>
          </div>
          <div className="results-grid">
            <div className="result-card">
              <div className="result-image">
                <img src="/images/antes1.jpg" alt="Resultado" className="result-img" />
              </div>
            </div>
            <div className="result-card">
              <div className="result-image">
                <img src="/images/depois1.jpg" alt="Resultado" className="result-img" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="about">
        <div className="section-container">
          <div className="about-content">
            <div className="about-text">
              <p className="section-subtitle">Sobre o Profissional</p>
              <h2 className="about-name">Thomas Maciel</h2>
              <div className="gold-line"></div>
              <p className="about-description">
                Thomas Maciel é cirurgião-dentista apaixonado por odontologia estética e especialista em Dentística pela FOB/USP. Ao longo de sua carreira, transformou milhares de sorrisos Combining cutting-edge technology with personalized care.
              </p>
            </div>
            <div className="about-cards">
              <div className="about-card">
                <span className="about-card-number">15+</span>
                <p className="about-card-label">Anos de experiência</p>
              </div>
              <div className="about-card">
                <span className="about-card-number">5000+</span>
                <p className="about-card-label">Sorrisos transformados</p>
              </div>
              <div className="about-card">
                <span className="about-card-number">98%</span>
                <p className="about-card-label">Satisfação dos pacientes</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="section-container">
          <div className="section-header">
            <p className="section-subtitle">Nossos Serviços</p>
            <h2 className="section-title">Tratamentos Especializados</h2>
            <div className="gold-line"></div>
          </div>
          <div className="services-carousel">
            <button className="carousel-btn prev" onClick={prevServices}>‹</button>
            <div className="services-track">
              {services.map((service, index) => (
                <div 
                  key={service.id} 
                  className="service-card"
                  style={{ transform: `translateX(-${servicesOffset * 33.33}%)` }}
                >
                  <div className="service-image">
                    <img src={service.image} alt={service.title} />
                    <div className="service-overlay">
                      <h3 className="service-title">{service.title}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="carousel-btn next" onClick={nextServices}>›</button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="testimonials">
        <div className="section-container">
          <div className="section-header">
            <p className="section-subtitle">Depoimentos</p>
            <h2 className="section-title">O que dizem nossos pacientes</h2>
            <div className="gold-line"></div>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">
                "Experiência incrível! O atendimento é excepcional e meu sorriso nunca ficou tão bonito. 
                Recomendo para todos que buscam excelência."
              </p>
              <p className="testimonial-author">Mariana Silva</p>
            </div>
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">
                "Profissionais extremamente competentes. Desde a primeira consulta fui tratada com 
                atenção e respeito. Meu implants ficou perfeito."
              </p>
              <p className="testimonial-author">Carlos Oliveira</p>
            </div>
            <div className="testimonial-card">
              <div className="stars">★★★★★</div>
              <p className="testimonial-text">
                "Transformou minha confiança. O clareamento superou todas as expectativas. 
                Clínica premium com atendimento five-star."
              </p>
              <p className="testimonial-author">Ana Paula Santos</p>
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="location" className="location">
        <div className="section-container">
          <div className="location-content">
            <div className="location-info">
              <p className="section-subtitle">Nossa Localização</p>
              <h2 className="section-title">Venha nos visitar</h2>
              <div className="gold-line"></div>
              <div className="contact-item">
                <span className="contact-icon">◈</span>
                <div>
                  <p className="contact-label">Endereço</p>
                  <p className="contact-text">Av. C, 540 - Conjunto Ceará I<br />Fortaleza - CE, 60533-612</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">◈</span>
                <div>
                  <p className="contact-label">Telefone</p>
                  <p className="contact-text">(85) 99426-8705</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">◈</span>
                <div>
                  <p className="contact-label">E-mail</p>
                  <p className="contact-text">contato@thomaciel.com.br</p>
                </div>
              </div>
            </div>
            <div className="map-container">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.356265754857!2d-38.54348352399547!3d-3.737935996184628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c748361f2e6c77%3A0x9e0e0a0c0d9e0a0c!2sAv.%20C%2C%20540%20-%20Conjunto%20Cear%C3%A1%20I%2C%20Fortaleza%20-%20CE!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Localização"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="contact" className="final-cta">
        <div className="final-cta-container">
          <h2 className="final-cta-title">Pronto para transformar seu sorriso?</h2>
          <p className="final-cta-description">
            Agende sua avaliação e descubra como podemos transformar seu sorriso com excelência e conforto.
          </p>
          <button className="cta-button" onClick={() => window.open('https://wa.me/5585994268705?text=Olá,%20vim%20pelo%20site%20e%20quero%20agendar%20uma%20avaliação.', '_blank')}>Agendar avaliação gratuita</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <img src={logoImg} alt="Thomas Maciel" className="footer-logo-img" />
            <div className="footer-brand-text">
              <span className="footer-line1">Dentista em Fortaleza</span>
              <span className="footer-line2">THOMAS MACIEL</span>
            </div>
          </div>
          <p className="footer-text">© 2024 Thomas Maciel. Todos os direitos reservados.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
