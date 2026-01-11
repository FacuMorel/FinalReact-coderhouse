import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProducts } from '../../services/products';
import ItemList from '../ItemList/ItemList';
import './ItemListContainer.css';

const ItemListContainer = ({ greeting }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const { categoryId } = useParams();

  useEffect(() => {
    setLoading(true);
    getProducts(categoryId)
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error loading products:', error);
        setProducts([]);
        setLoading(false);
      });
  }, [categoryId]);

  if (loading) {
    return (
      <div className="item-list-container">
        <div className="loader-container">
          <div className="loader"></div>
          <p>Cargando productos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="item-list-container">
      {greeting && <h2 className="greeting">{greeting}</h2>}
      {categoryId && (
        <h2 className="category-title">
          Categoría: {categoryId.charAt(0).toUpperCase() + categoryId.slice(1)}
        </h2>
      )}
      {products.length === 0 && !loading ? (
        <div className="empty-state">
          <p>No hay productos disponibles{categoryId ? ` en la categoría "${categoryId}"` : ''}.</p>
        </div>
      ) : (
        <ItemList products={products} />
      )}
    </div>
  );
};

export default ItemListContainer;
