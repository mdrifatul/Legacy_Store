import { motion } from "framer-motion";

const NewsLetter = () => {
  return (
    <section className="w-10/12 mx-auto py-24 border-t border-gray-200">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-emerald-50 text-neutral-900 flex flex-col md:flex-row items-center justify-between p-12 md:p-20 shadow-md"
      >
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight mb-4 text-emerald-900">
            Join the Legacy
          </h2>
          <p className="text-gray-600 text-lg max-w-md">
            Subscribe to our newsletter to receive exclusive offers, new arrival updates, and design inspiration.
          </p>
        </div>
        
        <div className="w-full md:w-1/2 flex justify-end">
          <form className="w-full max-w-md flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Your email address" 
              required
              className="flex-1 bg-transparent border-b border-gray-400 py-3 px-2 text-neutral-900 placeholder-gray-500 outline-none focus:border-neutral-900 transition-colors"
            />
            <button 
              type="submit" 
              className="bg-amber-600 border-b-2 border-emerald-900 hover:bg-amber-800 text-white px-8 py-3 text-sm font-semibold tracking-wider  transition-colors uppercase"
            >
              Subscribe
            </button>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default NewsLetter;