import '../styles/globals.css';
import { CartProvider } from '../context/CartContext';
import { OrderProvider } from '../context/OrderContext';
import Navbar from '../components/Navbar';

export default function MyApp({ Component, pageProps }) {
  return (
    <CartProvider>
      <OrderProvider>
        <Navbar />
        <Component {...pageProps} />
      </OrderProvider>
    </CartProvider>
  );
}

