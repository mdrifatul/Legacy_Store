import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { products } from "../data/products";

const BestSeller = () => {
  const navigate = useNavigate();
  const bestSellers = products.slice(4, 8);

  return (
    <section className="w-10/12 mx-auto py-16 border-t border-gray-200">
      <div className="flex flex-col items-center mb-16 gap-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <span className="text-sm font-semibold tracking-[0.3em] uppercase text-neutral-500 border-b-2 border-neutral-900 pb-1 mb-6 inline-block">
            Top Picks
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-900 leading-tight">
            Best <span className="text-emerald-700">Sellers</span>
          </h2>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {bestSellers.map((product, index) => (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
            key={product.id}
            onClick={() => navigate(`/product/${product.id}`)}
            className="group cursor-pointer flex flex-col gap-4"
          >
            <div className="relative overflow-hidden aspect-[4/5] bg-gray-100">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="text-white text-4xl font-serif tracking-widest border-b border-white pb-1 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 drop-shadow-md">
                  Quick View
                </span>
              </div>
            </div>

            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-serif font-semibold text-lg text-neutral-900 group-hover:opacity-70 transition-opacity">
                  {product.name}
                </h3>
                <p className="text-gray-500 text-sm mt-1">{product.brand}</p>
              </div>
              <span className="font-medium text-neutral-900">
                {product.price}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default BestSeller;
