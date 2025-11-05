import React, { useState, useEffect, useRef } from 'react';
import { useCart } from '../../context/CartContext';
import CartPopup from '../product/CartPopup';

const Header: React.FC = () => {
  const { getTotalItems } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const totalItems = getTotalItems();
  const navbarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const navbar = navbarRef.current;
    if (!navbar) return;

    const handleShow = () => setIsMenuOpen(true);
    const handleHide = () => setIsMenuOpen(false);

    const navbarElement = navbar.querySelector('#navbarNav');
    if (navbarElement) {
      navbarElement.addEventListener('show.bs.collapse', handleShow);
      navbarElement.addEventListener('hide.bs.collapse', handleHide);
    }

    return () => {
      if (navbarElement) {
        navbarElement.removeEventListener('show.bs.collapse', handleShow);
        navbarElement.removeEventListener('hide.bs.collapse', handleHide);
      }
    };
  }, []);

  useEffect(() => {
    const sections = ['home', 'about', 'stats', 'catalog', 'founder'];
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.id;
          if (sectionId && sections.includes(sectionId)) {
            setActiveSection(sectionId);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((sectionId) => {
      const section = document.getElementById(sectionId);
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      sections.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, []);

  return (
    <>
      <nav ref={navbarRef} className="navbar navbar-expand-lg navbar-light fixed-top shadow-md" style={{
        background: 'linear-gradient(135deg, rgba(245, 247, 245, 0.75) 0%, rgba(232, 235, 232, 0.7) 100%)',
        backdropFilter: 'blur(30px) saturate(200%)',
        WebkitBackdropFilter: 'blur(30px) saturate(200%)',
        borderBottom: '1px solid rgba(192, 192, 192, 0.3)',
        zIndex: 1030,
        boxShadow: '0 8px 32px rgba(13, 40, 24, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.6)',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        width: '100%',
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.8), transparent)',
          pointerEvents: 'none',
        }} />
        <div className="container">
          <a className="navbar-brand fw-bold" href="#home" style={{
            color: 'var(--color-emerald-dark)',
            textShadow: '1px 2px 4px rgba(0,0,0,0.1)',
            fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
            transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
            fontWeight: 700,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.textShadow = '2px 2px 8px rgba(0,0,0,0.2)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.textShadow = '2px 2px 4px rgba(0,0,0,0.1)';
          }}>
            <i className="fas fa-book me-2" style={{color: 'var(--color-accent)'}}></i>
            <span className="d-none d-sm-inline">Книжный Дом</span>
            <span className="d-inline d-sm-none">КД</span>
          </a>
        <div className="d-flex align-items-center gap-3">
          <button
            className="btn position-relative border-0 shadow-sm"
            onClick={() => setIsCartOpen(true)}
            style={{
              background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%)',
              borderRadius: 'var(--radius-sm)',
              padding: 'clamp(6px, 1.5vw, 8px) clamp(10px, 2vw, 16px)',
              color: 'white',
              transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
              fontSize: 'clamp(0.75rem, 2vw, 1rem)',
              boxShadow: 'var(--shadow-sm)',
              minWidth: 'auto',
            }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px) scale(1.05)';
                e.currentTarget.style.boxShadow = 'var(--shadow-accent)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'var(--shadow-sm)';
              }}
          >
            <i className="fas fa-shopping-cart" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.1rem)' }}></i>
            <span className="d-none d-sm-inline ms-1 ms-md-2" style={{ fontSize: 'clamp(0.7rem, 1.8vw, 1rem)' }}>Корзина</span>
            {totalItems > 0 && (
              <span
                className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                style={{
                  fontSize: 'clamp(0.6rem, 1.5vw, 0.75rem)',
                  padding: 'clamp(2px, 0.5vw, 4px) clamp(4px, 1vw, 6px)',
                  minWidth: 'clamp(16px, 3vw, 20px)',
                  animation: totalItems > 0 ? 'bounce 0.5s ease' : 'none',
                  lineHeight: '1.2',
                }}
              >
                {totalItems > 99 ? '99+' : totalItems}
              </span>
            )}
          </button>

          <button 
            className={`navbar-toggler border-0 shadow-sm d-lg-none ${isMenuOpen ? 'active' : ''}`}
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation"
            style={{
              background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%)',
              borderRadius: 'var(--radius-sm)',
              padding: '8px 12px',
              border: 'none',
              width: '40px',
              height: '40px',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <span 
              style={{
                width: '24px',
                height: '2px',
                backgroundColor: '#fff',
                borderRadius: '2px',
                transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                transform: isMenuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'rotate(0) translate(0, 0)',
                transformOrigin: 'center',
              }}
            ></span>
            <span 
              style={{
                width: '24px',
                height: '2px',
                backgroundColor: '#fff',
                borderRadius: '2px',
                transition: 'all 0.3s ease',
                opacity: isMenuOpen ? 0 : 1,
                transform: isMenuOpen ? 'scaleX(0)' : 'scaleX(1)',
              }}
            ></span>
            <span 
              style={{
                width: '24px',
                height: '2px',
                backgroundColor: '#fff',
                borderRadius: '2px',
                transition: 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)',
                transform: isMenuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'rotate(0) translate(0, 0)',
                transformOrigin: 'center',
              }}
            ></span>
          </button>
        </div>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item mx-1 mx-md-2">
              <a className="nav-link fw-semibold px-2 px-md-3 py-2 position-relative" href="#home"               style={{
                color: activeSection === 'home' ? 'var(--color-accent)' : 'var(--color-text)',
                fontSize: 'clamp(0.85rem, 2vw, 1rem)',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                if (activeSection !== 'home') {
                  e.currentTarget.style.color = 'var(--color-accent)';
                }
                const underline = e.currentTarget.querySelector('.nav-underline') as HTMLElement;
                if (underline) {
                  underline.style.width = '80%';
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection !== 'home') {
                  e.currentTarget.style.color = 'var(--color-text)';
                } else {
                  e.currentTarget.style.color = 'var(--color-accent)';
                }
                const underline = e.currentTarget.querySelector('.nav-underline') as HTMLElement;
                if (underline && activeSection !== 'home') {
                  underline.style.width = '0';
                }
              }}>
                <span className="d-none d-lg-inline">Главная</span>
                <span className="d-inline d-lg-none">Главная</span>
                <span style={{
                  position: 'absolute',
                  bottom: '8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: activeSection === 'home' ? '80%' : '0',
                  height: '2px',
                  background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%)',
                  transition: 'width 0.3s ease, left 0.3s ease, transform 0.3s ease',
                }} className="nav-underline"></span>
              </a>
            </li>
            <li className="nav-item mx-1 mx-md-2">
              <a className="nav-link fw-semibold px-2 px-md-3 py-2 position-relative" href="#about"               style={{
                color: activeSection === 'about' ? 'var(--color-accent)' : 'var(--color-text)',
                fontSize: 'clamp(0.85rem, 2vw, 1rem)',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                if (activeSection !== 'about') {
                  e.currentTarget.style.color = 'var(--color-accent)';
                }
                const underline = e.currentTarget.querySelector('.nav-underline') as HTMLElement;
                if (underline) {
                  underline.style.width = '80%';
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection !== 'about') {
                  e.currentTarget.style.color = 'var(--color-text)';
                } else {
                  e.currentTarget.style.color = 'var(--color-accent)';
                }
                const underline = e.currentTarget.querySelector('.nav-underline') as HTMLElement;
                if (underline && activeSection !== 'about') {
                  underline.style.width = '0';
                }
              }}>
                <span style={{
                  position: 'absolute',
                  bottom: '8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: activeSection === 'about' ? '80%' : '0',
                  height: '2px',
                  background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%)',
                  transition: 'width 0.3s ease, left 0.3s ease, transform 0.3s ease',
                }} className="nav-underline"></span>
                <span className="d-none d-lg-inline">О магазине</span>
                <span className="d-inline d-lg-none">О нас</span>
              </a>
            </li>
            <li className="nav-item mx-1 mx-md-2">
              <a className="nav-link fw-semibold px-2 px-md-3 py-2 position-relative" href="#stats"               style={{
                color: activeSection === 'stats' ? 'var(--color-accent)' : 'var(--color-text)',
                fontSize: 'clamp(0.85rem, 2vw, 1rem)',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                if (activeSection !== 'stats') {
                  e.currentTarget.style.color = 'var(--color-accent)';
                }
                const underline = e.currentTarget.querySelector('.nav-underline') as HTMLElement;
                if (underline) {
                  underline.style.width = '80%';
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection !== 'stats') {
                  e.currentTarget.style.color = 'var(--color-text)';
                } else {
                  e.currentTarget.style.color = 'var(--color-accent)';
                }
                const underline = e.currentTarget.querySelector('.nav-underline') as HTMLElement;
                if (underline && activeSection !== 'stats') {
                  underline.style.width = '0';
                }
              }}>
                <span style={{
                  position: 'absolute',
                  bottom: '8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: activeSection === 'stats' ? '80%' : '0',
                  height: '2px',
                  background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%)',
                  transition: 'width 0.3s ease, left 0.3s ease, transform 0.3s ease',
                }} className="nav-underline"></span>
                Статистика
              </a>
            </li>
            <li className="nav-item mx-1 mx-md-2">
              <a className="nav-link fw-semibold px-2 px-md-3 py-2 position-relative" href="#catalog"               style={{
                color: activeSection === 'catalog' ? 'var(--color-accent)' : 'var(--color-text)',
                fontSize: 'clamp(0.85rem, 2vw, 1rem)',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                if (activeSection !== 'catalog') {
                  e.currentTarget.style.color = 'var(--color-accent)';
                }
                const underline = e.currentTarget.querySelector('.nav-underline') as HTMLElement;
                if (underline) {
                  underline.style.width = '80%';
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection !== 'catalog') {
                  e.currentTarget.style.color = 'var(--color-text)';
                } else {
                  e.currentTarget.style.color = 'var(--color-accent)';
                }
                const underline = e.currentTarget.querySelector('.nav-underline') as HTMLElement;
                if (underline && activeSection !== 'catalog') {
                  underline.style.width = '0';
                }
              }}>
                <span style={{
                  position: 'absolute',
                  bottom: '8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: activeSection === 'catalog' ? '80%' : '0',
                  height: '2px',
                  background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%)',
                  transition: 'width 0.3s ease, left 0.3s ease, transform 0.3s ease',
                }} className="nav-underline"></span>
                Каталог
              </a>
            </li>
            <li className="nav-item mx-1 mx-md-2">
              <a className="nav-link fw-semibold px-2 px-md-3 py-2 position-relative" href="#founder"               style={{
                color: activeSection === 'founder' ? 'var(--color-accent)' : 'var(--color-text)',
                fontSize: 'clamp(0.85rem, 2vw, 1rem)',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'color 0.3s ease',
              }}
              onMouseEnter={(e) => {
                if (activeSection !== 'founder') {
                  e.currentTarget.style.color = 'var(--color-accent)';
                }
                const underline = e.currentTarget.querySelector('.nav-underline') as HTMLElement;
                if (underline) {
                  underline.style.width = '80%';
                }
              }}
              onMouseLeave={(e) => {
                if (activeSection !== 'founder') {
                  e.currentTarget.style.color = 'var(--color-text)';
                } else {
                  e.currentTarget.style.color = 'var(--color-accent)';
                }
                const underline = e.currentTarget.querySelector('.nav-underline') as HTMLElement;
                if (underline && activeSection !== 'founder') {
                  underline.style.width = '0';
                }
              }}>
                <span style={{
                  position: 'absolute',
                  bottom: '8px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: activeSection === 'founder' ? '80%' : '0',
                  height: '2px',
                  background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%)',
                  transition: 'width 0.3s ease, left 0.3s ease, transform 0.3s ease',
                }} className="nav-underline"></span>
                <span className="d-none d-lg-inline">Контакты</span>
                <span className="d-inline d-lg-none">Контакты</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <CartPopup isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
};

export default Header;