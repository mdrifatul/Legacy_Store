import { motion } from "framer-motion";

const features = [
  {
    id: 1,
    name: "Living Elegance",
    className: "col-span-3 row-span-2",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "Grand Dining",
    className: "col-span-2 row-span-2 col-start-4",
    image: "https://images.unsplash.com/photo-1581955427155-890ed868b03b?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 3,
    name: "Sanctuary Sleek",
    className: "col-span-2 row-span-2 row-start-3",
    image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "The Atelier",
    className: "col-span-3 row-span-2 col-start-3 row-start-3",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    name: "Statement Pieces",
    className: "col-span-3 row-span-2 row-start-5",
    image: "https://plus.unsplash.com/premium_photo-1721514886605-87216da45ecb?q=80&w=1008&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
  },
  {
    id: 6,
    name: "Outdoor Living",
    className: "col-span-2 row-span-2 col-start-4 row-start-5",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800"
  }
];

const Feature = () => {
  return (
    <section className="w-11/12 mx-auto py-16">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="mb-16 flex flex-col items-center text-center"
      >
        <span className="text-sm font-semibold tracking-[0.3em] uppercase text-neutral-500 border-b-2 border-neutral-900 pb-1 mb-6 inline-block">
          THE SUITES
        </span>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-900 leading-tight">
          Featured <span className="text-emerald-700">Categories</span>
        </h2>
      </motion.div>
      <div className="grid grid-cols-5 grid-rows-6 gap-2 md:gap-6 h-[600px] md:h-[800px]">
        {features.map((feature, index) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            viewport={{ once: true }}
            key={feature.id} 
            className={`relative group overflow-hidden ${feature.className}`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
              style={{ backgroundImage: `url('${feature.image}')` }}
            ></div>
            <div className="absolute inset-0 bg-black/30 transition-opacity duration-300 group-hover:bg-black/40"></div>
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <h3 className="text-white text-xl md:text-2xl font-serif font-semibold tracking-wide text-center">
                {feature.name}
              </h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Feature;