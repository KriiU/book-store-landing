import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="py-5" style={{
      background: 'linear-gradient(135deg, #0D2818 0%, #1A472A 30%, #1C3D1C 60%, #0D2818 100%)',
      position: 'relative',
      overflow: 'hidden'
    }}>
      <div style={{
        position: 'absolute',
        top: '0',
        left: '0',
        right: '0',
        bottom: '0',
        background: 'radial-gradient(circle at 20% 20%, rgba(192, 192, 192, 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(26, 71, 42, 0.2) 0%, transparent 50%)',
        pointerEvents: 'none'
      }}></div>
      
      <div className="container position-relative">
        <div className="row">
          <div className="col-lg-4 mb-4">
            <h5 className="fw-bold mb-4 text-white" style={{
              fontSize: '1.8rem',
              textShadow: '2px 2px 4px rgba(0,0,0,0.3)'
            }}>
              <i className="fas fa-book me-2" style={{color: '#C0C0C0'}}></i>
              Книжный Дом
            </h5>
            <p className="text-white-50" style={{
              fontSize: '1.1rem',
              lineHeight: '1.6'
            }}>
              Элитный книжный магазин для настоящих ценителей литературы. 
              Мы предлагаем только лучшее для вашего чтения.
            </p>
          </div>
          <div className="col-lg-4 mb-4">
            <h6 className="fw-bold mb-4 text-white" style={{
              fontSize: '1.3rem',
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
            }}>
              Быстрые ссылки
            </h6>
            <ul className="list-unstyled">
              {[
                { href: '#home', text: 'Главная' },
                { href: '#about', text: 'О магазине' },
                { href: '#stats', text: 'Статистика' },
                { href: '#catalog', text: 'Каталог' },
                { href: '#founder', text: 'Контакты' }
              ].map((link, index) => (
                <li key={index} className="mb-2">
                  <a 
                    href={link.href} 
                    className="text-white-50 text-decoration-none d-block py-2 px-3 rounded"
                    style={{
                      transition: 'all 0.3s ease',
                      fontSize: '1.1rem'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = 'rgba(192, 192, 192, 0.25)';
                      e.currentTarget.style.color = '#C0C0C0';
                      e.currentTarget.style.transform = 'translateX(10px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = 'rgba(255, 255, 255, 0.5)';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    {link.text}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-lg-4 mb-4">
            <h6 className="fw-bold mb-4 text-white" style={{
              fontSize: '1.3rem',
              textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
            }}>
              Контактная информация
            </h6>
            <div className="space-y-3">
              {[
                { icon: 'fas fa-envelope', text: 'info@bookstore.com' },
                { icon: 'fas fa-phone', text: '+7 (999) 123-45-67' },
                { icon: 'fas fa-map-marker-alt', text: 'Москва, Россия' }
              ].map((contact, index) => (
                <p key={index} className="text-white-50 mb-3 d-flex align-items-center" style={{
                  fontSize: '1.1rem',
                  transition: 'all 0.3s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = 'white';
                  e.currentTarget.style.transform = 'translateX(5px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = 'rgba(255, 255, 255, 0.5)';
                  e.currentTarget.style.transform = 'translateX(0)';
                }}>
                  <i className={`${contact.icon} me-3`} style={{
                    color: '#C0C0C0',
                    fontSize: '1.2rem',
                    width: '20px'
                  }}></i>
                  {contact.text}
                </p>
              ))}
            </div>
          </div>
        </div>
        <hr className="my-5" style={{
          borderColor: 'rgba(192, 192, 192, 0.3)',
          borderWidth: '2px'
        }} />
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="mb-0 text-white-50" style={{fontSize: '1.1rem'}}>
              &copy; 2025 Книжный Дом. Все права защищены.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="mb-0 text-white-50" style={{fontSize: '1.1rem'}}>
              Данный сайт создан{' '}
              <a 
                href="https://kriiudev.vercel.app/" 
                target="_blank" 
                rel="noopener noreferrer"
                style={{
                  color: '#C0C0C0',
                  textDecoration: 'none',
                  transition: 'all 0.3s ease',
                  fontWeight: 600
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#fff';
                  e.currentTarget.style.textDecoration = 'underline';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#C0C0C0';
                  e.currentTarget.style.textDecoration = 'none';
                }}
              >
                <strong>kriiu</strong>
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;