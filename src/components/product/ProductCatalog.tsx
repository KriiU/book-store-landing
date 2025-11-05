import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { apiService, ApiProduct } from '../../services/apiService';
import { useCart } from '../../context/CartContext';

const ProductCatalog: React.FC = () => {
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ApiProduct | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);
  const { addToCart, isInCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const productsData = await apiService.getProducts();
        setProducts(productsData);
        setError(null);
      } catch (err) {
        console.error('Ошибка загрузки данных:', err);
        setError(err instanceof Error ? err.message : 'Произошла ошибка');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleRefreshData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const productsData = await apiService.getProducts();
      setProducts(productsData);
    } catch (err) {
      console.error('Ошибка обновления данных:', err);
      setError(err instanceof Error ? err.message : 'Произошла ошибка');
    } finally {
      setLoading(false);
    }
  }, []);

  const handleReadExcerpt = useCallback((product: ApiProduct) => {
    setSelectedProduct(product);
    setShowModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setShowModal(false);
    setSelectedProduct(null);
  }, []);

  const productsCount = useMemo(() => products.length, [products.length]);

  if (loading) {
    return (
      <section id="catalog" className="py-5" style={{
        backgroundImage: 'url(/images/hero2.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundAttachment: 'fixed',
        position: 'relative',
        minHeight: '500px',
      }}>
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: 'rgba(245, 247, 245, 0.85)',
          zIndex: 0,
        }} />
        <div className="container position-relative" style={{ zIndex: 1 }}>
          <div className="row mb-4 mb-lg-5">
            <div className="col-12 text-center">
              <div className="mb-4">
                <div className="skeleton-title mx-auto" style={{
                  width: '300px',
                  height: '40px',
                  background: 'linear-gradient(90deg, var(--color-surface-2) 25%, var(--color-surface-3) 50%, var(--color-surface-2) 75%)',
                  backgroundSize: '200% 100%',
                  animation: 'skeleton-loading 1.5s ease-in-out infinite',
                  borderRadius: '8px',
                }}></div>
              </div>
              <div className="mb-4">
                <div className="skeleton-text mx-auto" style={{
                  width: '400px',
                  maxWidth: '100%',
                  height: '24px',
                  background: 'linear-gradient(90deg, var(--color-surface-2) 25%, var(--color-surface-3) 50%, var(--color-surface-2) 75%)',
                  backgroundSize: '200% 100%',
                  animation: 'skeleton-loading 1.5s ease-in-out infinite',
                  borderRadius: '8px',
                }}></div>
              </div>
            </div>
          </div>
          
          <div className="row g-3 g-md-4 g-lg-5">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="col-6 col-sm-6 col-md-6 col-lg-4 col-xl-3">
                <div className="card shadow-lg border-0 h-100" style={{
                  background: 'var(--color-surface)',
                  borderRadius: '20px',
                  minHeight: '400px',
                }}>
                  <div className="skeleton-image" style={{
                    width: '100%',
                    height: 'clamp(280px, 40vw, 390px)',
                    background: 'linear-gradient(90deg, var(--color-surface-2) 25%, var(--color-surface-3) 50%, var(--color-surface-2) 75%)',
                    backgroundSize: '200% 100%',
                    animation: 'skeleton-loading 1.5s ease-in-out infinite',
                    borderRadius: '20px 20px 0 0',
                  }}></div>
                  <div className="card-body p-4">
                    <div className="skeleton-title mb-3" style={{
                      width: '80%',
                      height: '20px',
                      background: 'linear-gradient(90deg, var(--color-surface-2) 25%, var(--color-surface-3) 50%, var(--color-surface-2) 75%)',
                      backgroundSize: '200% 100%',
                      animation: 'skeleton-loading 1.5s ease-in-out infinite',
                      borderRadius: '4px',
                    }}></div>
                    <div className="skeleton-text mb-3" style={{
                      width: '60%',
                      height: '16px',
                      background: 'linear-gradient(90deg, var(--color-surface-2) 25%, var(--color-surface-3) 50%, var(--color-surface-2) 75%)',
                      backgroundSize: '200% 100%',
                      animation: 'skeleton-loading 1.5s ease-in-out infinite',
                      borderRadius: '4px',
                    }}></div>
                    <div className="skeleton-text mb-4" style={{
                      width: '100%',
                      height: '60px',
                      background: 'linear-gradient(90deg, var(--color-surface-2) 25%, var(--color-surface-3) 50%, var(--color-surface-2) 75%)',
                      backgroundSize: '200% 100%',
                      animation: 'skeleton-loading 1.5s ease-in-out infinite',
                      borderRadius: '4px',
                    }}></div>
                    <div className="skeleton-button" style={{
                      width: '100%',
                      height: '44px',
                      background: 'linear-gradient(90deg, var(--color-surface-2) 25%, var(--color-surface-3) 50%, var(--color-surface-2) 75%)',
                      backgroundSize: '200% 100%',
                      animation: 'skeleton-loading 1.5s ease-in-out infinite',
                      borderRadius: '20px',
                    }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <style>{`
          @keyframes skeleton-loading {
            0% {
              background-position: 200% 0;
            }
            100% {
              background-position: -200% 0;
            }
          }
        `}</style>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-5 section section--alt">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center py-5">
              <div className="card shadow-lg border-0 mx-auto card-surface" style={{maxWidth: '500px'}}>
                <div className="card-body p-5">
                  <i className="fas fa-exclamation-triangle mb-4 text-accent" style={{fontSize: '5rem', textShadow: '2px 2px 4px rgba(0,0,0,0.1)'}}></i>
                  <h4 className="fw-bold mb-3" style={{color: 'var(--color-text)'}}>Ошибка загрузки</h4>
                  <p className="mb-4" style={{color: 'var(--color-text-muted)'}}>{error}</p>
                  <button 
                    className="btn btn-lg px-4 py-3 shadow-lg btn-gradient"
                    onClick={handleRefreshData}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = 'var(--shadow-emerald)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'var(--shadow-accent)';
                    }}
                  >
                    <i className="fas fa-redo me-2"></i>
                    Попробовать снова
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="catalog" className="py-5" style={{
      backgroundImage: 'url(/images/hero2.png)',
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
        background: 'rgba(245, 247, 245, 0.85)',
        zIndex: 0,
      }} />
      <div className="container position-relative" style={{ zIndex: 1 }}>
        <div className="row mb-4 mb-lg-5">
          <div className="col-12 text-center">
            <h2 className="display-4 fw-bold mb-4 heading-1 gradient-text">
              <i className="fas fa-book-open me-3 text-accent" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.2)'}}></i>
              Наш каталог книг
            </h2>
            <p className="lead mb-4 subheading" style={{ fontWeight: 500 }}>
              Коллекция из {productsCount} уникальных книг на любой вкус с реальными ценами
            </p>
            <button 
              className="btn btn-lg px-5 py-3 shadow-lg btn-gradient"
              onClick={handleRefreshData}
              disabled={loading}
              onMouseEnter={(e) => {
                if (!loading) {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.boxShadow = '0 10px 30px rgba(255, 140, 0, 0.5)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = '0 6px 20px rgba(255, 140, 0, 0.3)';
              }}
            >
              <i className="fas fa-sync-alt me-2"></i>
              {loading ? 'Загрузка...' : 'Обновить каталог'}
            </button>
          </div>
        </div>

        <div className="row mb-4 mb-lg-5">
          <div className="col-12 text-center">
            <div className="badge px-5 py-3 fs-5 text-white shadow-lg badge-accent" style={{ borderWidth: '2px' }}>
              <i className="fas fa-book me-2"></i>
              Показано: {productsCount} книг
            </div>
          </div>
        </div>

        <div className="row g-3 g-md-4 g-lg-5">
          {productsCount > 0 ? (
            products.map((product) => (
              <div key={product.id} className="col-6 col-sm-6 col-md-6 col-lg-4 col-xl-3">
                <div 
                  className="card shadow-lg border-0 h-100 overflow-hidden card-surface"
                  style={{ minHeight: 'auto', transition: 'all 0.3s ease' }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-10px) scale(1.02)';
                    e.currentTarget.style.boxShadow = '0 20px 40px rgba(0,0,0,0.15)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0) scale(1)';
                    e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.1)';
                  }}
                >
                  <div className="position-relative overflow-hidden" style={{borderRadius: '20px 20px 0 0'}}>
                    <img
                      src={product.productimage || 'https://via.placeholder.com/300x390?text=Book+Cover'}
                      alt={product.name || 'Книга'}
                      className="card-img-top"
                      style={{ height: 'clamp(180px, 35vw, 390px)', objectFit: 'cover', transition: 'transform 0.4s ease', width: '100%' }}
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x390?text=Book+Cover';
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.1)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    />
                    <div className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" 
                         style={{
                           background: 'linear-gradient(135deg, rgba(26, 71, 42, 0.85) 0%, rgba(13, 40, 24, 0.9) 100%)',
                           opacity: 0, 
                           transition: 'opacity 0.3s ease'
                         }}
                         onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                         onMouseLeave={(e) => e.currentTarget.style.opacity = '0'}>
                      <button 
                        className="btn text-white shadow-lg"
                        style={{
                          background: 'linear-gradient(135deg, var(--color-silver-light) 0%, var(--color-silver) 100%)',
                          border: 'none',
                          borderRadius: '20px',
                          padding: 'clamp(8px, 2vw, 12px) clamp(12px, 3vw, 24px)',
                          fontSize: 'clamp(0.75rem, 2vw, 1rem)',
                          fontWeight: '600',
                          transition: 'all 0.3s ease',
                          color: 'var(--color-emerald-dark) !important',
                        }}
                        onClick={() => handleReadExcerpt(product)}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'scale(1.05)';
                          e.currentTarget.style.boxShadow = '0 8px 25px rgba(192, 192, 192, 0.4)';
                          e.currentTarget.style.background = 'linear-gradient(135deg, var(--color-silver) 0%, var(--color-silver-dark) 100%)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'scale(1)';
                          e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
                          e.currentTarget.style.background = 'linear-gradient(135deg, var(--color-silver-light) 0%, var(--color-silver) 100%)';
                        }}
                      >
                        <i className="fas fa-book-open me-1 me-sm-2"></i>
                        <span className="d-none d-sm-inline">Читать отрывок</span>
                        <span className="d-inline d-sm-none">Читать</span>
                      </button>
                    </div>
                  </div>
                  
                  <div className="card-body d-flex flex-column" style={{ padding: 'clamp(12px, 2vw, 16px)' }}>
                    <h5 className="card-title fw-bold mb-2 heading-1" style={{ fontSize: 'clamp(0.75rem, 2.5vw, 1.1rem)', textShadow: '1px 1px 2px rgba(0,0,0,0.1)', lineHeight: '1.3' }}>
                      <i className="fas fa-bookmark me-1 me-sm-2 text-accent" style={{ fontSize: 'clamp(0.7rem, 2vw, 1rem)' }}></i>
                      <span style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {product.name || 'Книга без названия'}
                      </span>
                    </h5>
                    
                    <div className="mb-2">
                      <span className="badge px-2 px-sm-3 py-1 py-sm-2 shadow-sm badge-accent" style={{ fontSize: 'clamp(0.65rem, 1.8vw, 0.8rem)', fontWeight: 600 }}>
                        <i className="fas fa-book me-1"></i>
                        Книга
                      </span>
                    </div>
                    
                    <p className="card-text mb-2 mb-sm-3 flex-grow-1 d-none d-sm-block" style={{ color: 'var(--color-text-muted)', fontSize: 'clamp(0.7rem, 2vw, 0.95rem)', lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {product.desc || 'Описание книги отсутствует. Это увлекательное произведение, которое обязательно стоит прочитать.'}
                    </p>
                    
                    <div className="d-flex justify-content-between align-items-center mb-2 mb-sm-3">
                      <div>
                        <span className="fw-bold text-accent" style={{ fontSize: 'clamp(1rem, 3vw, 1.4rem)', textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}>
                          {apiService.parsePrice(product.price || '0').toLocaleString()} ₽
                        </span>
                      </div>
                      <small className="fw-bold d-none d-sm-inline" style={{color: 'var(--color-text-muted)', fontSize: 'clamp(0.7rem, 1.5vw, 0.85rem)'}}>
                        <i className="fas fa-hashtag me-1"></i>
                        {product.id || 'N/A'}
                      </small>
                    </div>
                    
                    <div className="d-grid">
                      <button 
                        className={`btn shadow-lg ${isInCart(product.id) ? 'btn-success' : 'btn-gradient'}`}
                        style={{ 
                          borderRadius: '15px', 
                          padding: 'clamp(8px, 2vw, 12px)', 
                          fontWeight: 600,
                          height: 'clamp(36px, 8vw, 48px)',
                          minHeight: 'clamp(36px, 8vw, 48px)',
                          border: isInCart(product.id) ? '2px solid #28a745' : 'none',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 'clamp(0.75rem, 2vw, 0.95rem)',
                        }}
                        onClick={() => addToCart(product)}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          if (!isInCart(product.id)) {
                            e.currentTarget.style.boxShadow = 'var(--shadow-emerald)';
                          }
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'translateY(0)';
                          if (!isInCart(product.id)) {
                            e.currentTarget.style.boxShadow = 'var(--shadow-accent)';
                          }
                        }}
                      >
                        {isInCart(product.id) ? (
                          <>
                            <i className="fas fa-check me-1 me-sm-2"></i>
                            <span style={{ fontSize: 'inherit' }}>В корзине</span>
                          </>
                        ) : (
                          <>
                            <i className="fas fa-shopping-bag me-1 me-sm-2"></i>
                            <span style={{ fontSize: 'inherit' }}>В корзину</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center py-5">
              <div className="card shadow-lg border-0 card-surface" style={{ borderRadius: '20px' }}>
                <div className="card-body p-5">
                  <i className="fas fa-book-reader mb-4 text-accent" style={{ fontSize: '5rem', textShadow: '2px 2px 4px rgba(0,0,0,0.1)' }}></i>
                  <h4 className="fw-bold mb-3" style={{color: 'var(--color-text)'}}>Книги не найдены</h4>
                  <p className="mb-0" style={{color: 'var(--color-text-muted)'}}>
                    Попробуйте обновить каталог
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {showModal && selectedProduct && (
        <>
          {/* Backdrop */}
          <div 
            className="position-fixed top-0 start-0 w-100 h-100"
            tabIndex={-1} 
            style={{
              backgroundColor: 'rgba(0,0,0,0.7)', 
              backdropFilter: 'blur(5px)', 
              zIndex: 1050,
              animation: 'fadeIn 0.3s ease-out',
            }}
            onClick={handleCloseModal}
          />
          <div 
            className="position-fixed"
            style={{
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 1060,
              width: '90%',
              maxWidth: '900px',
              maxHeight: '90vh',
              animation: 'slideIn 0.3s ease-out',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content shadow-lg modal-surface d-flex flex-column" style={{ borderRadius: '25px', maxHeight: '90vh', overflow: 'hidden' }}>
              <div className="modal-header modal-header-surface d-flex justify-content-between align-items-center flex-shrink-0" style={{ borderRadius: '25px 25px 0 0', padding: 'clamp(16px, 3vw, 24px) clamp(20px, 4vw, 30px)' }}>
                <h5 className="modal-title fw-bold mb-0" style={{color: '#2C1810', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)'}}>
                  <i className="fas fa-book-open me-2 text-accent"></i>
                  Отрывок из книги
                </h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={handleCloseModal}
                  aria-label="Close"
                  style={{filter: 'brightness(0.7)', margin: '0'}}
                ></button>
              </div>
              <div className="modal-body overflow-auto flex-grow-1" style={{ padding: 'clamp(16px, 3vw, 24px) clamp(20px, 4vw, 30px)' }}>
                <div className="row">
                  <div className="col-12 col-md-4 mb-3 mb-md-4 d-flex justify-content-center justify-content-md-start">
                    <img
                      src={selectedProduct.productimage || 'https://via.placeholder.com/300x350?text=Book+Cover'}
                      alt={selectedProduct.name || 'Книга'}
                      className="rounded shadow-lg"
                      style={{
                        width: '100px',
                        height: '120px',
                        objectFit: 'cover',
                        borderRadius: '15px',
                        transition: 'transform 0.3s ease',
                        flexShrink: 0
                      }}
                      loading="lazy"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/300x350?text=Book+Cover';
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = 'scale(1.05)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = 'scale(1)';
                      }}
                    />
                  </div>
                  <div className="col-12 col-md-8">
                    <h4 className="fw-bold mb-2 mb-md-3 heading-1" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.1)', fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)' }}>
                      {selectedProduct.name || 'Книга без названия'}
                    </h4>
                    <div className="mb-3 mb-md-4">
                      <span className="badge px-3 px-md-4 py-2 shadow-sm badge-accent" style={{ borderRadius: '20px', fontSize: 'clamp(0.75rem, 1.5vw, 1rem)', fontWeight: 600 }}>
                        <i className="fas fa-book me-2"></i>
                        Книга
                      </span>
                    </div>
                    <div className="mb-3 mb-md-4">
                      <h6 className="fw-bold mb-2 mb-md-3" style={{color: '#2C1810', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)'}}>📖 Описание:</h6>
                      <p className="text-muted mb-0" style={{fontSize: 'clamp(0.875rem, 2vw, 1.1rem)', lineHeight: '1.6'}}>
                        {selectedProduct.desc || 'Описание книги отсутствует. Это увлекательное произведение, которое обязательно стоит прочитать.'}
                      </p>
                    </div>
                    <div className="mb-3 mb-md-4">
                      <h6 className="fw-bold mb-2 mb-md-3" style={{color: '#2C1810', fontSize: 'clamp(0.9rem, 2vw, 1.1rem)'}}>✨ Отрывок:</h6>
                      <div 
                        className="p-3 p-md-4 rounded shadow-sm" 
                        style={{
                          background: 'linear-gradient(145deg, var(--color-surface) 0%, var(--color-surface-2) 100%)',
                          border: '2px solid var(--color-accent)',
                          fontStyle: 'italic',
                          borderRadius: '15px',
                          position: 'relative'
                        }}
                      >
                        <div style={{
                          position: 'absolute',
                          top: '-10px',
                          left: '15px',
                          background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%)',
                          color: 'white',
                          padding: '4px 12px',
                          borderRadius: '15px',
                          fontSize: 'clamp(0.7rem, 1.5vw, 0.8rem)',
                          fontWeight: '600',
                          boxShadow: 'var(--shadow-sm)',
                        }}>
                          Отрывок
                        </div>
                        <p className="mb-0 mt-2 mt-md-3" style={{
                          color: 'var(--color-text-muted)',
                          fontSize: 'clamp(0.875rem, 2vw, 1.1rem)',
                          lineHeight: '1.7'
                        }}>
                          "Это увлекательная история, которая захватывает с первых страниц. 
                          Автор мастерски создает атмосферу и погружает читателя в мир своих персонажей. 
                          Каждая глава открывает новые грани сюжета и заставляет переворачивать страницу за страницей..."
                        </p>
                      </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <span className="fw-bold text-accent" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.1)', fontSize: 'clamp(1.25rem, 3vw, 1.75rem)' }}>
                          {apiService.parsePrice(selectedProduct.price || '0').toLocaleString()} ₽
                        </span>
                      </div>
                      <small className="text-muted" style={{fontSize: 'clamp(0.75rem, 1.5vw, 1rem)'}}>
                        ID: {selectedProduct.id || 'N/A'}
                      </small>
                    </div>
                  </div>
                </div>
              </div>
              <div className="modal-footer modal-footer-surface d-flex justify-content-between align-items-center gap-2 gap-md-3 flex-shrink-0" style={{ borderRadius: '0 0 25px 25px', padding: 'clamp(16px, 3vw, 24px) clamp(20px, 4vw, 30px)' }}>
                <button 
                  type="button" 
                  className="btn btn-secondary px-4 py-2 shadow-sm" 
                  onClick={handleCloseModal}
                  style={{borderRadius: '20px', fontWeight: '600', flex: '0 0 auto'}}
                >
                  Закрыть
                </button>
                <button 
                  type="button" 
                  className={`btn px-4 py-2 shadow-lg ${isInCart(selectedProduct.id) ? 'btn-success' : 'btn-gradient'}`}
                  style={{ borderRadius: '20px', fontWeight: '600', flex: '0 0 auto' }}
                  onClick={() => {
                    addToCart(selectedProduct);
                    handleCloseModal();
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 140, 0, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 140, 0, 0.2)';
                  }}
                >
                  {isInCart(selectedProduct.id) ? (
                    <>
                      <i className="fas fa-check me-2"></i>
                      В корзине
                    </>
                  ) : (
                    <>
                      <i className="fas fa-shopping-bag me-2"></i>
                      В корзину
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translate(-50%, -45%);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%);
          }
        }
      `}</style>
    </section>
  );
};

export default ProductCatalog;