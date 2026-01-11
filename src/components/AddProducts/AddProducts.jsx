import { useState } from 'react';
import { addProductsToFirestore } from '../../utils/addProductsToFirestore';
import './AddProducts.css';

const AddProducts = () => {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleAddProducts = async () => {
    setLoading(true);
    setMessage('');
    
    const success = await addProductsToFirestore();
    
    if (success) {
      setMessage('Productos agregados correctamente');
    } else {
      setMessage('Error al agregar productos. Verifica las reglas de Firestore.');
    }
    
    setLoading(false);
  };

  return (
    <div className="add-products">
      <div className="add-products-container">
        <h2>Agregar Productos a Firestore</h2>
        <p>Ejecuta esto una sola vez para agregar todos los productos al catálogo.</p>
        <button
          onClick={handleAddProducts}
          disabled={loading}
          className="add-products-button"
        >
          {loading ? 'Agregando...' : 'Agregar Productos'}
        </button>
        {message && (
          <div className={`add-products-message ${message.includes('OK') ? 'success' : 'error'}`}>
            {message}
          </div>
        )}
      </div>
    </div>
  );
};

export default AddProducts;
