import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import NavBar from './components/NavBar/NavBar';
import ItemListContainer from './components/ItemListContainer/ItemListContainer';
import ItemDetailContainer from './components/ItemDetailContainer/ItemDetailContainer';
import Cart from './components/Cart/Cart';
import Checkout from './components/Checkout/Checkout';
import AddProducts from './components/AddProducts/AddProducts';
import './App.css';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <NavBar />
        <Routes>
          <Route
            path="/"
            element={<ItemListContainer greeting="Bienvenido a nuestra tienda" />}
          />
          <Route
            path="/category/:categoryId"
            element={<ItemListContainer />}
          />
          <Route
            path="/item/:itemId"
            element={<ItemDetailContainer />}
          />
          <Route
            path="/cart"
            element={<Cart />}
          />
          <Route
            path="/checkout"
            element={<Checkout />}
          />
          <Route
            path="/add-products"
            element={<AddProducts />}
          />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
