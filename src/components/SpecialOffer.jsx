import { motion } from "framer-motion";
import { Link } from "react-router-dom";
const SpecialOffer = () => {
  return (
    <section className="w-10/12 mx-auto py-24 border-t border-gray-200">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-emerald-950 flex flex-col md:flex-row items-stretch overflow-hidden shadow-2xl"
      >
        <div className="w-full md:w-1/2 p-12 md:p-20 text-white flex flex-col justify-center">
          <span className="text-sm font-semibold tracking-[0.3em] uppercase text-gray-400 mb-6">
            Limited Time
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold leading-tight mb-6">
            Summer Elegance <br /> Event
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-md leading-relaxed">
            Elevate your living space with our exclusive collection. Enjoy 
            <span className="font-semibold text-white"> 20% off</span> on selected handcrafted pieces for a limited time.
          </p>
          <div className="flex">
            <Link
              to="/products"
              className="inline-block bg-amber-600 border-b-2 border-emerald-900 hover:bg-amber-800 text-xs font-semibold tracking-[0.2em] uppercase px-10 py-4 transition-colors duration-300"
            >
              Explore Collection
            </Link>
          </div>
        </div>
        
        <div className="w-full md:w-1/2 h-[400px] md:h-auto relative">
          <img 
            src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800" 
            alt="Elegant living room furniture" 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
};
export default SpecialOffer;
