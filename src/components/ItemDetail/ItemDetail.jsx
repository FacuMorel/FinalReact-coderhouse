import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import ItemCount from '../ItemCount/ItemCount';
import './ItemDetail.css';

const ItemDetail = ({ product }) => {
  const { addItem, isInCart } = useCart();
  const [showItemCount, setShowItemCount] = useState(!isInCart(product.id));

  const handleAddToCart = (quantity) => {
    addItem(product, quantity);
    setShowItemCount(false);
  };

  return (
    <div className="item-detail">
      <div className="item-detail-content">
        <div className="item-detail-image-container">
          <img
            src={product.image}
            alt={product.name}
            className="item-detail-image"
          />
          {product.stock === 0 && (
            <div className="item-detail-out-of-stock">Sin stock</div>
          )}
        </div>
        <div className="item-detail-info">
          <h1 className="item-detail-name">{product.name}</h1>
          <p className="item-detail-category">
            Categoría: <span>{product.category}</span>
          </p>
          <p className="item-detail-price">
            ${product.price?.toLocaleString('es-AR')}
          </p>
          <p className="item-detail-description">{product.description}</p>
          <div className="item-detail-stock">
            {product.stock > 0 ? (
              <span className="item-detail-stock-available">
                Stock disponible: {product.stock} unidades
              </span>
            ) : (
              <span className="item-detail-stock-unavailable">
                Producto sin stock
              </span>
            )}
          </div>
          {showItemCount ? (
            <ItemCount
              stock={product.stock}
              onAdd={handleAddToCart}
            />
          ) : (
            <div className="item-detail-added">
              <p className="item-detail-added-message">
                ✓ Producto agregado al carrito
              </p>
              <Link to="/cart" className="item-detail-cart-link">
                Ver carrito
              </Link>
              <button
                onClick={() => setShowItemCount(true)}
                className="item-detail-add-more"
              >
                Agregar más
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;
