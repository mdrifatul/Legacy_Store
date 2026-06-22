import { useContext } from "react";
import { FiTrash2 } from "react-icons/fi";
import { Link } from "react-router-dom";
import { CartContext } from "../../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalItems, totalPrice } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center w-11/12 mx-auto">
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 mb-6">Your Cart is Empty</h1>
        <p className="text-gray-500 mb-8">Looks like you haven't added any items to your cart yet.</p>
        <Link 
          to="/" 
          className="bg-amber-600 border-b-2 border-emerald-900 hover:bg-amber-800 text-white px-8 py-3 text-sm font-semibold tracking-wider transition-colors uppercase"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="w-11/12 mx-auto py-12 md:py-20">
      <h1 className="text-3xl md:text-4xl font-serif font-bold text-emerald-900 mb-12">Shopping Cart</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="w-full lg:w-2/3 flex flex-col gap-6">
          {cart.map((item) => (
            <div key={item.id} className="flex flex-col sm:flex-row gap-6  bg-gray-100 border border-gray-200 p-6">
            <div className="w-full sm:w-32 h-40 flex-shrink-0 bg-gray-100 overflow-hidden block">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              
              <div className="flex flex-col flex-1 justify-between">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-xs tracking-widest uppercase text-gray-500 mb-1">{item.brand}</p>
                    <Link to={`/product/${item.id}`} className="text-xl font-serif font-semibold text-neutral-900 hover:opacity-70 transition-opacity">
                      {item.name}
                    </Link>
                  </div>
                  <p className="text-lg font-medium text-neutral-900">{item.price}</p>
                </div>

                <div className="flex justify-between items-end mt-6">
                  <div className="flex items-center border border-gray-300 w-fit h-10">
                    <button 
                      onClick={() => updateQuantity(item.id, -1)}
                      className="px-4 text-lg hover:bg-gray-100 h-full transition-colors flex items-center justify-center"
                    >-</button>
                    <span className="w-10 text-center text-sm font-medium">{item.quantity}</span>
                    <button 
                      onClick={() => updateQuantity(item.id, 1)}
                      className="px-4 text-lg hover:bg-gray-100 h-full transition-colors flex items-center justify-center"
                    >+</button>
                  </div>
                
                  <button 
                    onClick={() => removeFromCart(item.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors p-2"
                    aria-label="Remove item"
                  >
                    <FiTrash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="w-full lg:w-1/3">
          <div className="bg-gray-100 p-8 border border-gray-200 sticky top-28">
            <h2 className="text-xl font-serif font-bold text-emerald-900 mb-6 border-b border-gray-200 pb-4">Order Summary</h2>
            
            <div className="flex justify-between mb-4 text-gray-600">
              <span>Items ({totalItems})</span>
              <span>${totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between mb-6 text-gray-600">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>
            
            <div className="flex justify-between items-end border-t border-gray-200 pt-6 mb-8">
              <span className="font-semibold text-neutral-900 text-lg">Total</span>
              <span className="font-bold text-neutral-900 text-2xl">${totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            
            <Link to="/checkout" className="w-full bg-amber-600 border-b-2 border-emerald-900 hover:bg-amber-800 text-white h-14 flex items-center justify-center text-sm font-semibold tracking-wider  transition-colors uppercase">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;