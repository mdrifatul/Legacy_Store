import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { CartContext } from "../../context/CartContext";
import { products } from "../../data/products";

const Details = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  
  const [mainImage, setMainImage] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setMainImage(product.image);
      setQuantity(1);
      window.scrollTo(0, 0);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-3xl font-serif text-neutral-900 mb-4">Product Not Found</h2>
        <button onClick={() => navigate("/")} className="text-gray-500 hover:text-black border-b border-black pb-1">
          Return to Home
        </button>
      </div>
    );
  }

  const relatedProducts = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="w-11/12 mx-auto py-12 md:py-20">
      <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-24">
        <div className="w-full lg:w-1/2 flex flex-col gap-4">
          <div className="w-full aspect-[4/3] sm:aspect-square bg-gray-100 overflow-hidden">
            <img src={mainImage} alt={product.name} className="w-full h-full object-cover" />
          </div>
          {product.gallery && product.gallery.length > 1 && (
            <div className="flex gap-4 overflow-x-auto pb-2 custom-scrollbar">
              {product.gallery.map((img, idx) => (
                <div 
                  key={idx} 
                  onClick={() => setMainImage(img)}
                  className={`w-24 h-24 flex-shrink-0 cursor-pointer overflow-hidden border-2 transition-all ${mainImage === img ? 'border-emerald-900' : 'border-transparent opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <p className="text-sm tracking-widest uppercase text-gray-500 mb-3">{product.brand}</p>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-emerald-900 mb-4 leading-tight">{product.name}</h1>
          <p className="text-2xl text-neutral-900 mb-8 font-medium">{product.price}</p>
          
          <div className="mb-8">
            <h3 className="text-lg font-bold mb-3 uppercase tracking-wide text-sm text-neutral-800">Description</h3>
            <p className="text-gray-600 leading-relaxed">{product.description}</p>
          </div>

          {product.features && (
            <div className="mb-10">
              <h3 className="text-lg font-bold mb-3 uppercase tracking-wide text-sm text-neutral-800">Product Features</h3>
              <ul className="list-disc pl-5 text-gray-600 space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-6 mt-8 border-t border-gray-200 pt-8">
            <div className="flex items-center border border-gray-300 h-14 w-full sm:w-1/3">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-6 h-full text-gray-500 hover:text-black hover:bg-gray-50 transition-colors"
              >
                -
              </button>
              <div className="flex-1 text-center font-medium">
                {quantity}
              </div>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="px-6 h-full text-gray-500 hover:text-black hover:bg-gray-50 transition-colors"
              >
                +
              </button>
            </div>
            <button 
              onClick={() => {
                addToCart(product, quantity);
                setQuantity(1); // Reset after adding
              }}
              className="flex-1 bg-amber-600 border-b-2 border-emerald-900 hover:bg-amber-800 text-white h-14 text-sm font-semibold tracking-wider transition-colors uppercase"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="border-t border-gray-200 pt-16">
          <h2 className="text-3xl font-serif font-bold mb-10 text-neutral-900 text-center">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {relatedProducts.map((relatedP) => (
              <div 
                key={relatedP.id} 
                onClick={() => navigate(`/product/${relatedP.id}`)}
                className="group cursor-pointer flex flex-col"
              >
                <div className="relative w-full aspect-[4/5] bg-gray-200 overflow-hidden mb-4">
                  <img src={relatedP.image} alt={relatedP.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div>
                  <h3 className="font-serif font-semibold text-lg text-neutral-900 group-hover:underline decoration-1 underline-offset-4">{relatedP.name}</h3>
                  <p className="text-gray-500 font-medium mt-1">{relatedP.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Details;