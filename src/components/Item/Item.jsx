import { Link } from 'react-router-dom';
import './Item.css';

const Item = ({ product }) => {
  return (
    <div className="item-card">
      <Link to={`/item/${product.id}`} className="item-link">
        <div className="item-image-container">
          <img
            src={product.image || '/placeholder-image.jpg'}
            alt={product.name}
            className="item-image"
          />
          {product.stock === 0 && (
            <div className="item-out-of-stock">Sin stock</div>
          )}
        </div>
        <div className="item-info">
          <h3 className="item-name">{product.name}</h3>
          <p className="item-category">{product.category}</p>
          <p className="item-price">${product.price?.toLocaleString('es-AR')}</p>
          {product.stock > 0 && product.stock <= 5 && (
            <p className="item-low-stock">¡Últimas {product.stock} unidades!</p>
          )}
        </div>
      </Link>
    </div>
  );
};

export default Item;
