// Script para agregar productos a Firestore
// Ejecutar desde la consola del navegador o crear un componente temporal
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import { products } from '../data/products';

export const addProductsToFirestore = async () => {
  try {
    const productsRef = collection(db, 'products');
    // Remover el campo id ya que Firestore lo genera automáticamente
    const promises = products.map(product => {
      const { id, ...productData } = product;
      return addDoc(productsRef, productData);
    });
    await Promise.all(promises);
    console.log(`Se agregaron ${products.length} productos a Firestore`);
    return true;
  } catch (error) {
    console.error('Error al agregar productos:', error);
    if (error.code === 'permiso-denegado') {
      console.error('Error de permisos. Verifica las reglas de Firestore.');
    }
    return false;
  }
};

// Para usar desde la consola del navegador después de importar:
// addProductsToFirestore()
