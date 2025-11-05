import React from 'react';
import { useCart } from '../../context/CartContext';
import { apiService } from '../../services/apiService';

interface CartPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartPopup: React.FC<CartPopupProps> = ({ isOpen, onClose }) => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalPrice, getTotalItems } = useCart();

  if (!isOpen) return null;

  const handleCheckout = () => {
    alert(`Спасибо за заказ! Итого: ${getTotalPrice().toLocaleString()} ₽`);
    clearCart();
    onClose();
  };

  return (
    <>
      <div
        className="position-fixed top-0 start-0 w-100 h-100"
        style={{
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          backdropFilter: 'blur(5px)',
          zIndex: 1040,
          animation: 'fadeIn 0.3s ease-out',
        }}
        onClick={onClose}
      />
      
      <div
        className="position-fixed"
        style={{
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          zIndex: 1050,
          width: '90%',
          maxWidth: '600px',
          maxHeight: '90vh',
          animation: 'slideIn 0.3s ease-out',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="card shadow-lg border-0 modal-surface"
          style={{
            borderRadius: '25px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            maxHeight: '90vh',
          }}
        >
          <div
            className="modal-header-surface d-flex justify-content-between align-items-center p-4"
            style={{
              borderRadius: '25px 25px 0 0',
              borderBottom: '2px solid rgba(255, 80, 73, 0.3)',
            }}
          >
            <h5 className="modal-title fw-bold mb-0 d-flex align-items-center" style={{ color: '#2C1810', fontSize: '1.5rem' }}>
              <i className="fas fa-shopping-cart me-2 text-accent"></i>
              Корзина
              {getTotalItems() > 0 && (
                <span className="badge bg-danger ms-2" style={{ fontSize: '0.8rem' }}>
                  {getTotalItems()}
                </span>
              )}
            </h5>
            <button
              type="button"
              className="btn-close"
              onClick={onClose}
              aria-label="Close"
              style={{ filter: 'brightness(0.7)' }}
            />
          </div>

          <div
            className="modal-body"
            style={{
              overflowY: cartItems.length > 1 ? 'auto' : 'visible',
              flex: '1',
              background: 'linear-gradient(145deg, var(--color-surface) 0%, var(--color-surface-2) 10%, var(--color-surface) 100%)',
              padding: 'clamp(12px, 2vw, 16px)',
            }}
          >
            {cartItems.length === 0 ? (
              <div className="text-center py-5">
                <i className="fas fa-shopping-cart mb-4 text-accent" style={{ fontSize: '4rem', opacity: 0.5 }}></i>
                <h6 className="fw-bold mb-3" style={{ color: 'var(--color-text)' }}>
                  Корзина пуста
                </h6>
                <p className="mb-0" style={{ color: 'var(--color-text-muted)' }}>
                  Добавьте товары из каталога
                </p>
              </div>
            ) : (
              <div className="d-flex flex-column" style={{ gap: 'clamp(12px, 2vw, 16px)' }}>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="card shadow-sm border-0 card-surface"
                    style={{
                      borderRadius: '15px',
                      overflow: 'hidden',
                      transition: 'all 0.3s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateX(5px)';
                      e.currentTarget.style.boxShadow = '0 8px 20px rgba(0,0,0,0.15)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateX(0)';
                      e.currentTarget.style.boxShadow = '0 4px 10px rgba(0,0,0,0.1)';
                    }}
                  >
                    <div className="d-flex flex-column flex-md-row" style={{ padding: 'clamp(12px, 2vw, 16px)' }}>
                      <div
                        className="flex-shrink-0 mb-2 mb-md-0 me-md-3 text-center text-md-start"
                        style={{
                          width: '100%',
                          maxWidth: '80px',
                          height: '100px',
                          borderRadius: '10px',
                          overflow: 'hidden',
                          margin: '0 auto',
                        }}
                      >
                        <img
                          src={item.productimage || 'https://via.placeholder.com/80x100?text=Book'}
                          alt={item.name || 'Книга'}
                          className="w-100 h-100"
                          style={{
                            objectFit: 'cover',
                          }}
                          loading="lazy"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/80x100?text=Book';
                          }}
                        />
                      </div>

                      <div className="flex-grow-1 d-flex flex-column justify-content-between">
                        <div className="mb-2 mb-md-2">
                          <h6 className="fw-bold mb-1 text-center text-md-start" style={{ color: 'var(--color-text)', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>
                            {item.name || 'Книга без названия'}
                          </h6>
                          <p className="mb-0 d-none d-md-block text-muted" style={{ fontSize: '0.85rem', lineHeight: '1.3' }}>
                            {item.desc ? (item.desc.length > 60 ? `${item.desc.substring(0, 60)}...` : item.desc) : 'Описание отсутствует'}
                          </p>
                        </div>

                        <div className="d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2">
                          <div className="d-flex align-items-center gap-1 gap-sm-2">
                            <button
                              className="btn btn-sm"
                              style={{
                                background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: 'clamp(28px, 4vw, 32px)',
                                height: 'clamp(28px, 4vw, 32px)',
                                padding: '0',
                                fontSize: 'clamp(0.85rem, 2vw, 1rem)',
                                fontWeight: 'bold',
                                flexShrink: 0,
                              }}
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              -
                            </button>
                            <span className="fw-bold" style={{ minWidth: 'clamp(28px, 4vw, 35px)', textAlign: 'center', color: 'var(--color-text)', fontSize: 'clamp(0.85rem, 2vw, 1rem)' }}>
                              {item.quantity}
                            </span>
                            <button
                              className="btn btn-sm"
                              style={{
                                background: 'linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-2) 100%)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '50%',
                                width: 'clamp(28px, 4vw, 32px)',
                                height: 'clamp(28px, 4vw, 32px)',
                                padding: '0',
                                fontSize: 'clamp(0.85rem, 2vw, 1rem)',
                                fontWeight: 'bold',
                                flexShrink: 0,
                              }}
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              +
                            </button>
                          </div>

                          <div className="d-flex align-items-center gap-2 gap-sm-3">
                            <span className="fw-bold text-accent" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.1rem)', whiteSpace: 'nowrap' }}>
                              {(apiService.parsePrice(item.price || '0') * item.quantity).toLocaleString()} ₽
                            </span>
                            <button
                              className="btn btn-sm text-danger"
                              style={{
                                background: 'transparent',
                                border: 'none',
                                padding: '4px 8px',
                                fontSize: '1.1rem',
                                flexShrink: 0,
                              }}
                              onClick={() => removeFromCart(item.id)}
                              title="Удалить"
                            >
                              <i className="fas fa-trash-alt"></i>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {cartItems.length > 0 && (
            <div
              className="modal-footer-surface p-4"
              style={{
                borderRadius: '0 0 25px 25px',
                borderTop: '2px solid rgba(255, 80, 73, 0.3)',
              }}
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <span className="fw-bold" style={{ color: 'var(--color-text)', fontSize: '1.2rem' }}>
                  Итого:
                </span>
                <span className="fw-bold text-accent" style={{ fontSize: '1.5rem' }}>
                  {getTotalPrice().toLocaleString()} ₽
                </span>
              </div>
              <div className="d-grid gap-2">
                <button
                  className="btn btn-lg shadow-lg btn-gradient w-100"
                  style={{ borderRadius: '20px', fontWeight: '600' }}
                  onClick={handleCheckout}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = '0 8px 25px rgba(255, 140, 0, 0.4)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = '0 4px 15px rgba(255, 140, 0, 0.2)';
                  }}
                >
                  <i className="fas fa-credit-card me-2"></i>
                  Оформить заказ
                </button>
                <button
                  className="btn btn-outline-secondary w-100"
                  style={{ borderRadius: '20px', fontWeight: '600' }}
                  onClick={clearCart}
                >
                  <i className="fas fa-trash-alt me-2"></i>
                  Очистить корзину
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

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
    </>
  );
};

export default CartPopup;

