import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CartContext } from "../../context/CartContext";

const InputField = ({ label, id, type = "text", required = false, placeholder, className = "" }) => (
  <div className={`flex flex-col gap-2 ${className}`}>
    <label htmlFor={id} className="text-sm font-semibold text-gray-700">
      {label} {required && "*"}
    </label>
    <input 
      type={type} 
      id={id} 
      required={required} 
      className="border border-gray-300 p-3 outline-none focus:border-neutral-900 transition-colors" 
      placeholder={placeholder} 
    />
  </div>
);

const Checkout = () => {
  const { cart, totalItems, totalPrice, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center w-11/12 mx-auto">
        <h1 className="text-3xl font-serif font-bold text-neutral-900 mb-6">Checkout Unavailable</h1>
        <p className="text-gray-500 mb-8">Your cart is empty. Please add items to your cart before proceeding to checkout.</p>
        <Link 
          to="/" 
          className="bg-neutral-900 text-white px-8 py-3 text-sm font-semibold tracking-wider hover:bg-neutral-800 transition-colors uppercase"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    clearCart();
    navigate("/");
  };

  return (
    <div className="w-11/12 mx-auto py-12 md:py-20">
      <h1 className="text-3xl md:text-4xl font-serif font-bold text-emerald-800 mb-12">Checkout</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        <div className="w-full lg:w-2/3">
          <form id="checkout-form" onSubmit={handlePlaceOrder} className="flex flex-col gap-10">
            
            <section>
              <h2 className="text-xl font-serif font-bold text-neutral-900 mb-6 border-b border-gray-200 pb-2">Customer Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField label="Email Address" id="email" type="email" required placeholder="you@example.com" />
                <InputField label="Phone Number" id="phone" type="tel" placeholder="+1 (555) 000-0000" />
              </div>
            </section>

            <section>
              <h2 className="text-xl font-serif font-bold text-neutral-900 mb-6 border-b border-gray-200 pb-2">Shipping Address</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <InputField label="First Name" id="firstName" required placeholder="John" />
                <InputField label="Last Name" id="lastName" required placeholder="Doe" />
                <InputField label="Address" id="address" required placeholder="123 Furniture Lane" className="md:col-span-2" />
                <InputField label="City" id="city" required placeholder="New York" />
                <InputField label="State / Province" id="state" required placeholder="NY" />
                <InputField label="ZIP / Postal Code" id="zip" required placeholder="10001" />
              </div>
            </section>

            <section>
              <h2 className="text-xl font-serif font-bold text-neutral-900 mb-6 border-b border-gray-200 pb-2">Payment Method</h2>
              <div className="bg-gray-100 border border-gray-200 p-6 flex flex-col gap-6">
                
                <div className="flex items-center gap-4">
                  <input type="radio" id="creditCard" name="payment" defaultChecked className="w-4 h-4 text-neutral-900 accent-neutral-900" />
                  <label className="font-semibold text-neutral-900">Credit Card</label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pl-8">
                  <InputField label="Card Number" id="cardNumber" required placeholder="0000 0000 0000 0000" className="md:col-span-2" />
                  <InputField label="Expiry Date" id="expiryDate" required placeholder="MM/YY" />
                  <InputField label="CVC" id="cvc" required placeholder="123" />
                  <InputField label="Name on Card" id="nameOnCard" required placeholder="John Doe" className="md:col-span-2" />
                </div>
              </div>
            </section>
          </form>
        </div>

        <div className="w-full lg:w-1/3">
          <div className="bg-gray-100 p-8 border border-gray-200 sticky top-28">
            <h2 className="text-xl font-serif font-bold text-emerald-900 mb-6 border-b border-gray-200 pb-4">Order Summary</h2>
            
            <div className="flex flex-col gap-4 mb-6 border-b border-gray-200 pb-6">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-start gap-4">
                  <div className="flex gap-4">
                    <div className="w-16 h-16 bg-white overflow-hidden flex-shrink-0 border border-gray-200">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm text-neutral-900">{item.name}</span>
                      <span className="text-xs text-gray-500">Qty: {item.quantity}</span>
                    </div>
                  </div>
                  <span className="font-medium text-sm text-neutral-900">{item.price}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-between mb-4 text-gray-600 text-sm">
              <span>Subtotal ({totalItems} items)</span>
              <span>${totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            <div className="flex justify-between mb-6 text-gray-600 text-sm">
              <span>Shipping</span>
              <span className="text-green-600 font-medium">Free</span>
            </div>
            
            <div className="flex justify-between items-end border-t border-gray-200 pt-6 mb-8">
              <span className="font-semibold text-neutral-900 text-lg">Total</span>
              <span className="font-bold text-neutral-900 text-2xl">${totalPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            
            <button 
              form="checkout-form"
              type="submit" 
              className="w-full bg-amber-600 border-b-2 border-emerald-900 hover:bg-amber-800 text-white h-14 text-sm font-semibold tracking-wider  transition-colors uppercase"
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;