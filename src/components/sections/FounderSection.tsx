import React from 'react';

const FounderSection: React.FC = () => {
  return (
    <section id="founder" className="py-5" style={{
      backgroundImage: 'url(/images/pexels-enginakyurt-2952871.jpg)',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed',
      position: 'relative',
      overflow: 'hidden'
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
      <div style={{
        position: 'absolute',
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
        background: `
          radial-gradient(circle at 20% 30%, rgba(192, 192, 192, 0.15) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(26, 71, 42, 0.2) 0%, transparent 50%),
          radial-gradient(circle at 50% 50%, rgba(192, 192, 192, 0.1) 0%, transparent 60%)
        `,
        pointerEvents: 'none',
        zIndex: 1
      }}></div>
      
      <div className="container py-5 position-relative" style={{ zIndex: 2 }}>
        <div className="row">
          <div className="col-lg-8 mx-auto">
            <div 
              className="card shadow-lg border-0 text-white" 
              style={{
                background: 'linear-gradient(135deg, #0D2818 0%, #1A472A 30%, #1C3D1C 60%, #0D2818 100%)',
                borderRadius: '30px',
                border: '3px solid rgba(192, 192, 192, 0.4)',
                transition: 'all 0.4s ease',
                position: 'relative',
                overflow: 'hidden'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-5px) scale(1.02)';
                e.currentTarget.style.boxShadow = '0 25px 50px rgba(0,0,0,0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
              }}
            >
              <div style={{
                position: 'absolute',
                top: '-50%',
                right: '-50%',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle, rgba(192, 192, 192, 0.15) 0%, transparent 70%)',
                animation: 'float 6s ease-in-out infinite',
                pointerEvents: 'none'
              }}></div>
              
              <div className="card-body p-4 p-md-5 position-relative">
                <div className="text-center mb-4 mb-md-5">
                  <div 
                    className="rounded-circle bg-white d-inline-flex align-items-center justify-content-center mb-3 mb-md-4 shadow-lg" 
                    style={{
                      width: 'clamp(120px, 25vw, 180px)', 
                      height: 'clamp(120px, 25vw, 180px)', 
                      fontSize: 'clamp(3rem, 8vw, 5rem)', 
                      color: '#C0C0C0',
                      border: '4px solid rgba(192, 192, 192, 0.5)',
                      animation: 'pulse 3s ease-in-out infinite'
                    }}
                  >
                    <i className="fas fa-user-circle"></i>
                  </div>
                  <h2 className="fw-bold mb-2 mb-md-3" style={{
                    fontSize: 'clamp(1.75rem, 4vw, 2.5rem)',
                    textShadow: '3px 3px 6px rgba(0,0,0,0.3)'
                  }}>
                    Юрко КМ
                  </h2>
                  <h5 className="mb-3 mb-md-4 opacity-75" style={{
                    fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
                    textShadow: '2px 2px 4px rgba(0,0,0,0.2)'
                  }}>
                    <i className="fas fa-crown me-2" style={{color: '#C0C0C0'}}></i>
                    Основательница магазина
                  </h5>
                  <p className="lead mb-4 mb-md-5 opacity-75" style={{
                    fontSize: 'clamp(1rem, 2.5vw, 1.2rem)',
                    lineHeight: '1.7',
                    textShadow: '1px 1px 2px rgba(0,0,0,0.2)'
                  }}>
                    Страстная книголюбка, которая превратила свою любовь к чтению в дело жизни.
                    Каждая книга в нашем магазине отобрана с особой тщательностью и любовью.
                  </p>
                  <div className="mb-5 p-4 rounded-4" style={{
                    background: 'rgba(255, 255, 255, 0.1)',
                    border: '2px solid rgba(192, 192, 192, 0.4)',
                    backdropFilter: 'blur(10px)'
                  }}>
                    <i className="fas fa-heart me-2" style={{fontSize: '1.5rem', color: '#C0C0C0'}}></i>
                    <span className="opacity-75" style={{fontSize: '1.1rem', fontStyle: 'italic'}}>
                      "Книги — это порталы в другие миры, и я хочу помочь каждому найти свой путь."
                    </span>
                  </div>
                  <hr className="my-5" style={{borderColor: 'rgba(255,255,255,0.3)', borderWidth: '2px'}} />
                  <div className="row g-3 g-md-4 text-center">
                    <div className="col-12 col-md-4">
                      <div className="p-3 rounded-4 h-100" style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(192, 192, 192, 0.4)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(192, 192, 192, 0.25)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}>
                        <i 
                          className="fas fa-envelope mb-2 mb-md-3" 
                          style={{fontSize: 'clamp(1.5rem, 4vw, 2rem)', color: '#C0C0C0'}}
                        ></i>
                        <p className="mb-0 opacity-75" style={{fontSize: 'clamp(0.9rem, 2vw, 1.1rem)'}}>
                          yurko@bookstore.com
                        </p>
                      </div>
                    </div>
                    <div className="col-12 col-md-4">
                      <div className="p-3 rounded-4 h-100" style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(192, 192, 192, 0.4)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(192, 192, 192, 0.25)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}>
                        <i 
                          className="fas fa-phone mb-2 mb-md-3" 
                          style={{fontSize: 'clamp(1.5rem, 4vw, 2rem)', color: '#C0C0C0'}}
                        ></i>
                        <p className="mb-0 opacity-75" style={{fontSize: 'clamp(0.9rem, 2vw, 1.1rem)'}}>
                          +7 (999) 123-45-67
                        </p>
                      </div>
                    </div>
                    <div className="col-12 col-md-4">
                      <div className="p-3 rounded-4 h-100" style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        border: '1px solid rgba(192, 192, 192, 0.4)',
                        transition: 'all 0.3s ease'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(192, 192, 192, 0.25)';
                        e.currentTarget.style.transform = 'translateY(-3px)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                        e.currentTarget.style.transform = 'translateY(0)';
                      }}>
                        <i 
                          className="fas fa-map-marker-alt mb-2 mb-md-3" 
                          style={{fontSize: 'clamp(1.5rem, 4vw, 2rem)', color: '#C0C0C0'}}
                        ></i>
                        <p className="mb-0 opacity-75" style={{fontSize: 'clamp(0.9rem, 2vw, 1.1rem)'}}>
                          Москва, Россия
                        </p>
                      </div>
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

export default FounderSection;