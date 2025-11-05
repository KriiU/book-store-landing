import React from 'react';

const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-5 section section--alt" style={{
      backgroundImage: 'url(/images/pexels-enginakyurt-2952871.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed',
      position: 'relative',
    }}>
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'linear-gradient(135deg, rgba(13, 40, 24, 0.8) 0%, rgba(26, 71, 42, 0.75) 50%, rgba(13, 40, 24, 0.8) 100%)',
        zIndex: 0,
      }}></div>
      <div className="section__overlay" style={{ zIndex: 1 }}></div>
      
      <div className="container py-5 position-relative" style={{ zIndex: 2 }}>
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h2 className="display-4 fw-bold mb-4 heading-1" style={{
              color: '#FFFFFF',
              textShadow: '3px 3px 8px rgba(0, 0, 0, 0.7), 0 0 20px rgba(192, 192, 192, 0.5)',
              fontSize: 'clamp(2rem, 5vw, 3.5rem)',
              letterSpacing: '1px',
            }}>
              О нашем магазине
            </h2>
            <p className="lead lead-text" style={{
              color: 'rgba(255, 255, 255, 0.95)',
              textShadow: '2px 2px 6px rgba(0, 0, 0, 0.6), 0 0 15px rgba(192, 192, 192, 0.4)',
              fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
              fontWeight: '500',
              letterSpacing: '0.5px',
            }}>
              История любви к книгам
            </p>
          </div>
        </div>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div className="card shadow-lg border-0 card-surface rounded-lg" style={{ position: 'relative', overflow: 'hidden' }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-5px)';
              e.currentTarget.style.boxShadow = '0 25px 50px rgba(0,0,0,0.15)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
            }}>
              <div style={{
                position: 'absolute',
                top: '-50%',
                left: '-50%',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle, rgba(26, 71, 42, 0.08) 0%, transparent 70%)',
                animation: 'float 8s ease-in-out infinite',
                pointerEvents: 'none'
              }}></div>
              
              <div className="card-body p-5 position-relative">
                <div className="text-center mb-5">
                  <i 
                    className="fas fa-store mb-4 text-accent" 
                    style={{ fontSize: '4rem', textShadow: '3px 3px 6px rgba(0,0,0,0.2)', animation: 'bounce 3s ease-in-out infinite' }}
                  ></i>
                </div>
                <h3 className="fw-bold mb-5 text-center heading-1" style={{ fontSize: '2.2rem' }}>
                  Добро пожаловать в Книжный Дом
                </h3>
                <p className="lead mb-5 subheading" style={{ lineHeight: '1.7', textAlign: 'center' }}>
                  Мы — не просто магазин книг, мы — сообщество книголюбов, объединенных страстью к чтению.
                  Наш магазин создан с любовью к литературе и бережным отношением к каждой книге.
                </p>
                <div className="row g-4 mt-4">
                  <div className="col-md-4 text-center">
                    <div className="p-4 rounded-4 shadow-sm" style={{
                      background: 'linear-gradient(145deg, var(--color-surface) 0%, var(--color-surface-2) 100%)',
                      border: '2px solid rgba(26, 71, 42, 0.2)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 15px 30px rgba(26, 71, 42, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                    }}>
                      <i className="fas fa-award mb-3 text-accent" style={{ fontSize: '3rem', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}></i>
                      <h6 className="fw-bold mb-3" style={{ color: 'var(--color-text)', fontSize: '1.2rem' }}>
                        Качество
                      </h6>
                      <p className="mb-0" style={{ color: 'var(--color-text-muted)', fontSize: '1rem' }}>
                        Только проверенные издания
                      </p>
                    </div>
                  </div>
                  <div className="col-md-4 text-center">
                    <div className="p-4 rounded-4 shadow-sm" style={{
                      background: 'linear-gradient(145deg, var(--color-surface) 0%, var(--color-surface-2) 100%)',
                      border: '2px solid rgba(26, 71, 42, 0.2)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 15px 30px rgba(26, 71, 42, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                    }}>
                      <i className="fas fa-heart mb-3 text-accent" style={{ fontSize: '3rem', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}></i>
                      <h6 className="fw-bold mb-3" style={{ color: 'var(--color-text)', fontSize: '1.2rem' }}>
                        Страсть
                      </h6>
                      <p className="mb-0" style={{ color: 'var(--color-text-muted)', fontSize: '1rem' }}>
                        Мы любим то, что делаем
                      </p>
                    </div>
                  </div>
                  <div className="col-md-4 text-center">
                    <div className="p-4 rounded-4 shadow-sm" style={{
                      background: 'linear-gradient(145deg, var(--color-surface) 0%, var(--color-surface-2) 100%)',
                      border: '2px solid rgba(26, 71, 42, 0.2)',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-5px)';
                      e.currentTarget.style.boxShadow = '0 15px 30px rgba(26, 71, 42, 0.2)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
                    }}>
                      <i className="fas fa-users mb-3 text-accent" style={{ fontSize: '3rem', textShadow: '2px 2px 4px rgba(0,0,0,0.2)' }}></i>
                      <h6 className="fw-bold mb-3" style={{ color: 'var(--color-text)', fontSize: '1.2rem' }}>
                        Сообщество
                      </h6>
                      <p className="mb-0" style={{ color: 'var(--color-text-muted)', fontSize: '1rem' }}>
                        Тысячи довольных читателей
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
    </section>
  );
};

export default AboutSection;