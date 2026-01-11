import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { createOrder } from '../../services/orders';
import './Checkout.css';

const Checkout = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: ''
  });
  const [orderId, setOrderId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const orderData = {
        buyer: formData,
        items: cart,
        total: getTotalPrice()
      };

      const id = await createOrder(orderData);
      setOrderId(id);
      clearCart();
    } catch (err) {
      setError('Error al procesar la compra. Intenta nuevamente.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (orderId) {
    return (
      <div className="checkout">
        <div className="checkout-success">
          <h2>¡Compra realizada con éxito!</h2>
          <p>Tu orden ha sido procesada correctamente.</p>
          <div className="checkout-order-id">
            <p><strong>ID de Orden:</strong></p>
            <p className="order-id-value">{orderId}</p>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="checkout">
        <div className="checkout-empty">
          <h2>No hay productos en el carrito</h2>
          <p>Agrega productos para continuar con la compra</p>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <div className="checkout-container">
        <h1>Finalizar Compra</h1>
        
        <div className="checkout-content">
          <form onSubmit={handleSubmit} className="checkout-form">
            <h2>Datos de Contacto</h2>
            
            <div className="form-group">
              <label htmlFor="name">Nombre completo *</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Juan Pérez"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email *</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="ejemplo@ejemplo.com"
              />
            </div>
            
            <div className="form-group">
              <label htmlFor="phone">Teléfono *</label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                required
                placeholder="+54 99999999"
              />
            </div>
            
            {error && <div className="error-message">{error}</div>}
            
            <button type="submit" className="submit-button" disabled={loading}>
              {loading ? 'Procesando...' : 'Confirmar Compra'}
            </button>
          </form>
          
          <div className="checkout-suma">
            <h2>Resumen</h2>
            <div className="suma-items">
              {cart.map(item => (
                <div key={item.id} className="summary-item">
                  <p>{item.name}</p>
                  <p>Cantidad: {item.quantity}</p>
                  <p className="suma-precio">${(item.price * item.quantity).toLocaleString('es-AR')}</p>
                </div>
              ))}
            </div>
            <div className="suma-total">
              <h3>Total: ${getTotalPrice().toLocaleString('es-AR')}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
