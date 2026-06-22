import { motion } from "framer-motion";

const WhyChooseUs = () => {
  return (
    <div className="w-full px-6 lg:px-20 py-24 bg-gray-50 font-sans">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="max-w-3xl text-center">
            <div className="flex justify-center mb-6">
              <span className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-neutral-500 border-b-2 border-neutral-900 pb-1">
                Quality Assurance
              </span>
            </div>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-emerald-900 leading-tight">
              Why Choose <span className="text-emerald-700">Legacy Design</span>
            </h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mt-20 mb-16">
          {[
            { number: "1000", text: "Handcrafted Designs" },
            { number: "50", text: "Premium Materials" },
            { number: "20", text: "Years Warranty" },
            { number: "24/7", text: "Client Support" }
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-6 text-4xl md:text-5xl text-neutral-900 font-serif font-light">
                <span className="border-b-4 border-neutral-500 pb-1">
                  {stat.number}
                </span>
              </div>
              <p className="text-sm md:text-base text-neutral-600 font-medium leading-relaxed">
                {stat.text}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:w-1/2 relative"
          >
            <div className="aspect-4/5 bg-gray-200">
              <img
                src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
                alt="Artisan crafting furniture"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-1/2 h-1/2 bg-gray-200 -z-10"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="lg:w-1/2 flex flex-col justify-center"
          >
            <div className="mb-6">
              <span className="text-xs md:text-sm font-semibold tracking-[0.3em] uppercase text-neutral-500 border-b-2 border-neutral-900 pb-1">
                The Difference
              </span>
            </div>
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-neutral-900 leading-tight mb-6">
              Mastery in Every Detail
            </h3>
            <p className="text-gray-600 text-lg mb-6 leading-relaxed">
              At Legacy Design, we believe that true luxury lies in the details. Our furniture is not just built; it is crafted with intention, passion, and an unwavering commitment to quality.
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              From selecting the finest materials to the final touches, every step is overseen by master artisans who have dedicated their lives to perfecting their craft. The result is furniture that tells a story, furniture that becomes a part of your legacy.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUs;