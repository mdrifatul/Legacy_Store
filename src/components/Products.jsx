import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products";

const Products = () => {
  const navigate = useNavigate();

  return (
    <section className="w-10/12 mx-auto py-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-16 flex flex-col items-center text-center"
      >
        <span className="text-sm font-semibold tracking-[0.3em] uppercase text-neutral-500 border-b-2 border-neutral-900 pb-1 mb-6 inline-block">
          TIMELESS CREATIONS
        </span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-900 leading-tight">
          Featured <span className="text-emerald-700">Collections</span>
        </h2>
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-12">
        {products.map((product, index) => (
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: (index % 4) * 0.1 }}
            viewport={{ once: true }}
            key={product.id} 
            onClick={() => navigate(`/product/${product.id}`)}
            className="group cursor-pointer relative overflow-hidden aspect-[4/5] bg-gray-200"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
            
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none">
              <span className="text-white text-4xl font-serif tracking-widest border-b border-white pb-1 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 drop-shadow-md">
                Quick View
              </span>
            </div>

            <div className="absolute bottom-0 left-0 w-full p-5 flex justify-between items-end">
              <div>
                <h3 className="font-serif font-semibold text-lg md:text-xl text-white">
                  {product.name}
                </h3>
                <p className="text-gray-300 text-sm mt-1">{product.brand}</p>
              </div>
              
              <div className="relative overflow-hidden h-10 flex items-center justify-end min-w-[110px]">
                <span className="font-medium text-white text-lg absolute right-0 transition-all duration-300">
                  {product.price}
                </span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Products;
