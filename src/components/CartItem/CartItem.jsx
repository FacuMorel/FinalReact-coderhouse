import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { removeItem, updateQuantity } = useCart();

  const handleQuantityChange = (newQuantity) => {
    updateQuantity(item.id, newQuantity);
  };

  const handleRemove = () => {
    removeItem(item.id);
  };

  return (
    <div className="cart-item">
      <Link to={`/item/${item.id}`} className="cart-item-image-link">
        <img
          src={item.image}
          alt={item.name}
          className="cart-item-image"
        />
      </Link>
      <div className="cart-item-info">
        <Link to={`/item/${item.id}`} className="cart-item-name-link">
          <h3 className="cart-item-name">{item.name}</h3>
        </Link>
        <p className="cart-item-category">{item.category}</p>
        <p className="cart-item-price">${item.price?.toLocaleString('es-AR')}</p>
      </div>
      <div className="cart-item-controls">
        <div className="cart-item-quantity-controls">
          <button
            onClick={() => handleQuantityChange(item.quantity - 1)}
            className="cart-item-quantity-button"
          >
            -
          </button>
          <span className="cart-item-quantity">{item.quantity}</span>
          <button
            onClick={() => handleQuantityChange(item.quantity + 1)}
            className="cart-item-quantity-button"
            disabled={item.quantity >= item.stock}
          >
            +
          </button>
        </div>
        <p className="cart-item-subtotal">
          Subtotal: ${(item.price * item.quantity).toLocaleString('es-AR')}
        </p>
        <button
          onClick={handleRemove}
          className="cart-item-remove-button"
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default CartItem;
