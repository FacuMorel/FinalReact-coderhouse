import { useState } from 'react';
import './ItemCount.css';

const ItemCount = ({ stock, initial = 1, onAdd }) => {
  const [quantity, setQuantity] = useState(initial);

  const handleIncrement = () => {
    if (quantity < stock) {
      setQuantity(quantity + 1);
    }
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  const handleAddToCart = () => {
    if (quantity > 0 && quantity <= stock) {
      onAdd(quantity);
    }
  };

  if (stock === 0) {
    return (
      <div className="item-count">
        <p className="item-count-sin-stock">Producto sin stock</p>
      </div>
    );
  }

  return (
    <div className="item-count">
      <div className="item-count-controls">
        <button
          onClick={handleDecrement}
          disabled={quantity <= 1}
          className="item-count-button"
        >
          -
        </button>
        <span className="item-count-quantity">{quantity}</span>
        <button
          onClick={handleIncrement}
          disabled={quantity >= stock}
          className="item-count-button"
        >
          +
        </button>
      </div>
      <p className="item-count-stock">Stock disponible: {stock}</p>
      <button
        onClick={handleAddToCart}
        className="item-count-add-button"
        disabled={quantity <= 0 || quantity > stock}
      >
        Agregar al carrito
      </button>
    </div>
  );
};

export default ItemCount;
