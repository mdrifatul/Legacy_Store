import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const Banner = () => {
  return (
    <section className="relative overflow-hidden">
      <div className="flex-row md:flex items-center justify-center w-11/12 mx-auto h-full z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex items-center justify-center"
        >
          <img className="md:w-[500px] w-[400px]" src="./banner.webp" alt="" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-col justify-center h-[400px] md:h-[530px] max-w-xl px-4 md:px-0"
        >
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold tracking-wide text-neutral-900 leading-tight mb-6">
            Refined Living,
            <br />
            <span className="text-amber-600 italic">Timeless Design.</span>
          </h1>
          <p className="text-sm md:text-base text-stone-600 font-light leading-relaxed tracking-wide mb-8">
            Discover our carefully curated collection of classic handcrafted
            furniture, where modern heritage meets everyday comfort.
          </p>
          <div className="flex flex-row gap-4">
            <Link
              to={'/products'}
              className="inline-block bg-amber-600 border-b-2 border-emerald-900 hover:bg-amber-800 text-white text-sm font-semibold tracking-[0.3em] uppercase px-8 py-4 transition-all duration-300 shadow-sm "
            >
              Shop Now
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Banner;
