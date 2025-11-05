import React, { useEffect, useState } from 'react';
import AnimatedBookIcon from './AnimatedBookIcon';

const HeroSection: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="home"
      className="section section--hero"
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundImage: 'url(/images/hero2.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        paddingTop: 'clamp(60px, 8vw, 80px)',
        paddingBottom: 'clamp(40px, 6vw, 80px)',
      }}
    >
      <div 
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'linear-gradient(135deg, rgba(13, 40, 24, 0.85) 0%, rgba(26, 71, 42, 0.75) 100%)',
          zIndex: 1,
        }}
      />
      
      <div 
        style={{
          position: 'absolute',
          top: '-10%',
          right: '-5%',
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(192, 192, 192, 0.12) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(60px)',
          animation: 'float 6s ease-in-out infinite',
          zIndex: 1,
        }}
      />
      <div 
        style={{
          position: 'absolute',
          bottom: '-10%',
          left: '-5%',
          width: '400px',
          height: '400px',
          background: 'radial-gradient(circle, rgba(26, 71, 42, 0.15) 0%, transparent 70%)',
          borderRadius: '50%',
          filter: 'blur(50px)',
          animation: 'float 8s ease-in-out infinite reverse',
          zIndex: 1,
        }}
      />

      <div className="container position-relative" style={{ zIndex: 2 }}>
        <div className="row align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 80px)' }}>
          <div className="col-12 text-center px-3 px-md-4">
            <div className="mb-2 mb-md-3 d-flex flex-column align-items-center" style={{ animation: isLoaded ? 'fadeInUp 0.8s ease-out 0.2s both' : 'none' }}>
              <AnimatedBookIcon />
            </div>

            <div className="mb-4 mb-md-5 d-flex flex-column align-items-center">
              <h1 
                className="display-3 display-md-1 fw-bold mb-4 mb-md-5 text-white"
                style={{ 
                  textShadow: '2px 4px 8px rgba(0,0,0,0.5), 0 0 30px rgba(192, 192, 192, 0.3)',
                  fontSize: 'clamp(2rem, 5vw, 4.5rem)',
                  animation: isLoaded ? 'fadeInUp 0.8s ease-out 0.4s both' : 'none',
                  letterSpacing: '0.5px',
                  lineHeight: '1.2',
                }}
              >
                Добро пожаловать в
                <br />
                <span style={{ 
                  background: 'linear-gradient(135deg, #C0C0C0 0%, #E5E5E5 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  display: 'inline-block',
                  textShadow: 'none',
                }}>
                  Книжный Дом
                </span>
              </h1>
              
              <p
                className="lead mb-4 mb-md-5"
                style={{ 
                  maxWidth: '650px', 
                  margin: '0 auto', 
                  animation: isLoaded ? 'fadeInUp 0.8s ease-out 0.6s both' : 'none',
                  fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
                  color: 'rgba(255, 255, 255, 0.95)',
                  textShadow: '1px 2px 4px rgba(0,0,0,0.3)',
                  lineHeight: '1.6',
                  fontWeight: 400,
                }}
              >
                Элитный книжный магазин для настоящих ценителей литературы.
                <br className="d-none d-md-block" />
                <span style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                  Уникальная коллекция книг от классики до современных бестселлеров.
                </span>
              </p>

              <div
                className="d-flex flex-column flex-sm-row gap-3 gap-sm-4 justify-content-center"
                style={{ animation: isLoaded ? 'fadeInUp 0.8s ease-out 0.8s both' : 'none' }}
              >
                <a
                  href="#catalog"
                  className="btn btn-lg px-5 py-4 shadow-lg text-decoration-none btn-gradient"
                  style={{
                    fontSize: 'clamp(1rem, 2vw, 1.1rem)',
                    minWidth: '200px',
                  }}
                >
                  <i className="fas fa-shopping-bag me-2"></i>
                  <span className="d-none d-sm-inline">Купить книги</span>
                  <span className="d-inline d-sm-none">Купить</span>
                </a>
                <a
                  href="#catalog"
                  className="btn btn-lg px-5 py-4 shadow-lg text-decoration-none btn-outline-accent"
                  style={{
                    fontSize: 'clamp(1rem, 2vw, 1.1rem)',
                    minWidth: '200px',
                    borderColor: 'rgba(192, 192, 192, 0.8)',
                    color: '#fff !important',
                    background: 'rgba(192, 192, 192, 0.15)',
                    backdropFilter: 'blur(10px)',
                    textShadow: '0 1px 2px rgba(0, 0, 0, 0.3)',
                    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'rgba(192, 192, 192, 0.3)';
                    e.currentTarget.style.borderColor = 'rgba(192, 192, 192, 1)';
                    e.currentTarget.style.boxShadow = '0 8px 24px rgba(192, 192, 192, 0.4)';
                    e.currentTarget.style.textShadow = '0 2px 4px rgba(0, 0, 0, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'rgba(192, 192, 192, 0.15)';
                    e.currentTarget.style.borderColor = 'rgba(192, 192, 192, 0.8)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)';
                    e.currentTarget.style.textShadow = '0 1px 2px rgba(0, 0, 0, 0.3)';
                  }}
                >
                  <i className="fas fa-book-open me-2"></i>
                  <span className="d-none d-sm-inline">Посмотреть каталог</span>
                  <span className="d-inline d-sm-none">Каталог</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div 
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: 'linear-gradient(90deg, transparent, rgba(192, 192, 192, 0.5), transparent)',
        }}
      />
    </section>
  );
};

export default HeroSection;