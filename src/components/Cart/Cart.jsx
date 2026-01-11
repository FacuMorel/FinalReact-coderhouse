import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from '../CartItem/CartItem';
import './Cart.css';

const Cart = () => {
  const { cart, getTotalPrice, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart">
        <div className="cart-empty">
          <h2>Tu carrito está vacío</h2>
          <p>Agrega productos para comenzar a comprar</p>
          <Link to="/" className="cart-empty-link">
            Ver productos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart">
      <div className="cart-container">
        <div className="cart-header">
          <h1>Carrito de Compras</h1>
          <button onClick={clearCart} className="cart-clear-button">
            Vaciar carrito
          </button>
        </div>
        <div className="cart-items">
          {cart.map(item => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <div className="cart-summary">
          <div className="cart-total">
            <h2>Total: ${getTotalPrice().toLocaleString('es-AR')}</h2>
          </div>
          <Link to="/checkout" className="cart-checkout-button">
            Comprar
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Cart;
