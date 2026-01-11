import { collection, getDocs, doc, getDoc, query, where } from 'firebase/firestore';
import { db } from './firebase';

export const getProducts = async (categoryId) => {
  try {
    const productsRef = collection(db, 'products');
    let q;
    
    if (categoryId) {
      q = query(productsRef, where('category', '==', categoryId));
    } else {
      q = query(productsRef);
    }
    
    const querySnapshot = await getDocs(q);
    const products = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    
    return products;
  } catch (error) {
    console.error('Error fetching productos:', error);
    throw error;
  }
};

export const getProductById = async (productId) => {
  try {
    const docRef = doc(db, 'products', productId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return {
        id: docSnap.id,
        ...docSnap.data()
      };
    } else {
      throw new Error('Producto no funciona');
    }
  } catch (error) {
    console.error('Error fetching productos:', error);
    throw error;
  }
};
