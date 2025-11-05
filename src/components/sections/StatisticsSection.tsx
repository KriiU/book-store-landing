import React from 'react';

const StatisticsSection: React.FC = () => {
  const statistics = [
    {
      number: '10,000+',
      label: 'Книг в каталоге',
      icon: 'fas fa-book',
      color: 'linear-gradient(135deg, #1A472A 0%, #2D5016 100%)'
    },
    {
      number: '50,000+',
      label: 'Довольных клиентов',
      icon: 'fas fa-smile',
      color: 'linear-gradient(135deg, #1A472A 0%, #2D5016 100%)'
    },
    {
      number: '500,000+',
      label: 'Проданных книг',
      icon: 'fas fa-shopping-cart',
      color: 'linear-gradient(135deg, #1A472A 0%, #2D5016 100%)'
    },
    {
      number: '25+',
      label: 'Лет на рынке',
      icon: 'fas fa-calendar-alt',
      color: 'linear-gradient(135deg, #1A472A 0%, #2D5016 100%)'
    }
  ];

  return (
    <section id="stats" className="py-5" style={{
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
          radial-gradient(circle at 50% 50%, rgba(192, 192, 192, 0.1) 0%, transparent 60%),
          linear-gradient(45deg, rgba(192, 192, 192, 0.05) 0%, transparent 50%, rgba(26, 71, 42, 0.1) 100%)
        `,
        pointerEvents: 'none',
        zIndex: 1
      }}></div>
      
      <div className="container py-5 position-relative" style={{ zIndex: 2 }}>
        <div className="row mb-5">
          <div className="col-12 text-center">
            <h2 className="display-4 fw-bold mb-4" style={{
              color: '#FFFFFF',
              textShadow: '3px 3px 8px rgba(0, 0, 0, 0.7), 0 0 20px rgba(192, 192, 192, 0.5)',
              fontSize: 'clamp(1.75rem, 4vw, 3rem)',
              letterSpacing: '1px',
            }}>
              Наша статистика
            </h2>
            <p className="lead" style={{
              color: 'rgba(255, 255, 255, 0.95)',
              fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
              fontWeight: '500',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
            }}>
              Цифры, которые говорят сами за себя
            </p>
          </div>
        </div>
        <div className="row g-3 g-md-4 g-lg-5">
          {statistics.map((stat, index) => (
            <div key={index} className="col-6 col-md-6 col-lg-3">
              <div 
                className="card shadow-lg border-0 h-100" 
                style={{
                  background: 'linear-gradient(145deg, #ffffff 0%, #f8f9fa 100%)',
                  borderRadius: '25px',
                  border: '2px solid rgba(26, 71, 42, 0.2)',
                  transition: 'all 0.4s ease',
                  position: 'relative',
                  overflow: 'hidden'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-10px) scale(1.05)';
                  e.currentTarget.style.boxShadow = '0 25px 50px rgba(0,0,0,0.15)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'translateY(0) scale(1)';
                  e.currentTarget.style.boxShadow = '0 15px 35px rgba(0,0,0,0.1)';
                }}
              >
                <div style={{
                  position: 'absolute',
                  top: '-50%',
                  left: '-50%',
                  width: '200%',
                  height: '200%',
                  background: 'radial-gradient(circle, rgba(26, 71, 42, 0.08) 0%, transparent 70%)',
                  animation: `float ${4 + index}s ease-in-out infinite`,
                  pointerEvents: 'none'
                }}></div>
                
                <div className="card-body text-center p-3 p-md-4 p-lg-5 position-relative">
                  <div 
                    className="fw-bold mb-2 mb-md-3" 
                    style={{
                      background: stat.color,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
                      animation: 'pulse 2s ease-in-out infinite',
                      fontSize: 'clamp(1.5rem, 4vw, 2.5rem)'
                    }}
                  >
                    {stat.number}
                  </div>
                  <div 
                    className="text-uppercase fw-semibold mb-3 mb-md-4" 
                    style={{
                      color: '#2C1810',
                      fontSize: 'clamp(0.75rem, 2vw, 1rem)',
                      textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                    }}
                  >
                    {stat.label}
                  </div>
                  <i 
                    className={stat.icon} 
                    style={{
                      fontSize: 'clamp(1.5rem, 4vw, 2.5rem)', 
                      background: stat.color,
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      textShadow: '2px 2px 4px rgba(0,0,0,0.2)',
                      animation: 'bounce 3s ease-in-out infinite'
                    }}
                  ></i>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </section>
  );
};

export default StatisticsSection;