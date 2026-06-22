import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

const reviews = [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: "Interior Designer",
      rating: 5,
      text: "Absolutely stunning pieces. The craftsmanship is evident in every detail of my new dining table. It completely transformed my space and became the focal point of my entire home.",
      featured: true
    },
    {
      id: 2,
      name: "Michael Chen",
      role: "Architect",
      rating: 5,
      text: "Exceptional quality and customer service. The delivery was seamless, and the sofa feels incredibly luxurious.",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      role: "Homeowner",
      rating: 5,
      text: "I was hesitant to buy furniture online, but Legacy exceeded all my expectations. The materials used are top-notch.",
    }
  ];

const CustomerReview = () => {

  return (
    <section className="w-10/12 mx-auto py-24 border-t border-gray-200">
      <div className="flex flex-col items-center mb-16 gap-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-col items-center"
        >
          <span className="text-sm font-semibold tracking-[0.3em] uppercase text-neutral-500 border-b-2 border-neutral-900 pb-1 mb-6 inline-block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-emerald-900 leading-tight">
            Client <span className="text-emerald-700">Stories</span>
          </h2>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <motion.div 
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="lg:col-span-7 bg-emerald-950 text-white p-12 md:p-16 flex flex-col justify-between relative overflow-hidden group"
        >
          <div className="absolute -top-10 -right-10 text-[200px] font-serif leading-none opacity-5 text-white select-none pointer-events-none group-hover:scale-110 transition-transform duration-700">
            "
          </div>
          
          <div>
            <div className="flex gap-1 mb-8">
              {[...Array(reviews[0].rating)].map((_, i) => (
                <FiStar key={i} className="w-5 h-5 fill-yellow-500 text-yellow-500" />
              ))}
            </div>
            <p className="font-serif text-2xl md:text-3xl leading-relaxed text-gray-200 relative z-10">
              "{reviews[0].text}"
            </p>
          </div>
          
          <div className="mt-16 flex items-center gap-4 relative z-10">
            <div className="w-14 h-14 rounded-full bg-white text-neutral-900 flex items-center justify-center font-serif text-xl">
            {reviews[0].name.charAt(0)}
            </div>
            <div>
              <h4 className="font-serif font-semibold text-lg">{reviews[0].name}</h4>
              <span className="text-sm uppercase tracking-wider text-gray-400">
                {reviews[0].role}
              </span>
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-5 flex flex-col gap-8">
          {reviews.slice(1).map((review, index) => (
            <motion.div 
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              key={review.id} 
              className="bg-gray-50 p-8 md:p-10 border border-gray-100 flex flex-col flex-1 justify-between group hover:bg-white hover:shadow-xl transition-all duration-300"
            >
              <div>
                <div className="flex gap-1 mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <FiStar key={i} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed text-lg italic">
                  "{review.text}"
                </p>
              </div>
              
              <div className="mt-8 flex items-center gap-4 border-t border-gray-200 pt-6">
                <div className="w-10 h-10 rounded-full bg-neutral-900 text-white flex items-center justify-center font-serif">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-neutral-900">{review.name}</h4>
                  <span className="text-xs uppercase tracking-wider text-gray-500">
                    {review.role}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CustomerReview;