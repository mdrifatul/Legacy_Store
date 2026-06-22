import { motion } from "framer-motion";
import { useContext } from "react";
import { FiShoppingCart } from "react-icons/fi";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

const Navbar = () => {
  const { totalItems } = useContext(CartContext);
  return (
    <motion.div   
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="sticky top-0 z-50 border-b bg-white border-gray-200"
    >
        <div className="w-11/12 mx-auto flex h-20 items-center justify-between">
            <Link 
              to="/" 
              className="font-serif text-2xl md:text-3xl font-bold tracking-[0.3em] text-emerald-800 hover:opacity-80 transition-opacity "
            >
              LEGACY
            </Link>


          <div className="flex-1 lg:flex-none flex items-center justify-end gap-3 md:gap-5">
            <Link
            to={'/cart'}
              className="relative p-2.5 text-neutral-700 hover:text-black hover:scale-105 transition-all duration-200 cursor-pointer"
              aria-label="Shopping Cart"
            >
              <FiShoppingCart className="w-5.5 h-5.5 md:w-6 md:h-6" />
              <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-black text-[9px] font-bold text-white">
                {totalItems}
              </span>
            </Link> 
          </div>
        </div>
    </motion.div>
  );
};

export default Navbar;