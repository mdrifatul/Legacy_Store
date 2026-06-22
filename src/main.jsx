import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Products from './components/Products';
import { CartProvider } from './context/CartContext';
import './index.css';
import Main from './layout/Main';
import Cart from './page/Cart/Cart';
import Checkout from './page/Checkout/Checkout';
import Details from './page/Details/Details';
import Home from './page/Home/Home';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Main></Main>,
    children:[
      {
        path:'/',
        element: <Home></Home>
      },
      {
        path: '/product/:id',
        element: <Details></Details>
      },
      {
        path: '/cart',
        element: <Cart></Cart>
      },
      {
        path: '/checkout',
        element: <Checkout></Checkout>
      },
      {
        path: '/products',
        element: <Products></Products>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  </StrictMode>,
)
