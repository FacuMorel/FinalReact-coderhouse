import { collection, addDoc } from 'firebase/firestore';
import { db } from './firebase';

export const createOrder = async (orderData) => {
  try {
    const ordersRef = collection(db, 'orders');
    const docRef = await addDoc(ordersRef, orderData);
    return docRef.id;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};
