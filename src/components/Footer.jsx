import { motion } from "framer-motion";
import { FaClock, FaEnvelope, FaMapMarkerAlt, FaPhone, FaPinterestP } from "react-icons/fa";
import { FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";

const Footer = () => {
  return (
    <div className=" text-neutral-900 border-t border-gray-200">
      <div className="w-11/12 mx-auto py-20 px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <motion.div 
          initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0 }}
            viewport={{ once: true }}
            className="md:col-span-1"
          >
            <div className="flex items-center mb-6">
              <span className="text-2xl font-serif font-bold text-neutral-900">Legacy Design</span>
            </div>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              Timeless elegance crafted with passion. Experience luxury in every detail.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-colors">
                <FiFacebook className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-colors">
                <FiInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-colors">
                <FiTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-neutral-900 hover:text-white hover:border-neutral-900 transition-colors">
                <FaPinterestP className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-serif font-semibold mb-6 border-b-2 border-neutral-900 w-fit pb-1 text-neutral-900">Our Collections</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Living Room</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Dining Room</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Bedroom</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Office</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Outdoor</a></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-serif font-semibold mb-6 border-b-2 border-neutral-900 w-fit pb-1 text-neutral-900">Customer Care</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Shipping & Delivery</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Returns & Exchanges</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Warranty Information</a></li>
              <li><a href="#" className="hover:text-neutral-900 transition-colors">Track Your Order</a></li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-serif font-semibold mb-6 border-b-2 border-neutral-900 w-fit pb-1 text-neutral-900">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-neutral-900 w-4 h-4" />
                <span>123 Heritage Lane, Luxury City, LC 54321</span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-neutral-900 w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-neutral-900 w-4 h-4" />
                <span>support@legacydesign.com</span>
              </li>
              <li className="flex items-center gap-3">
                <FaClock className="text-neutral-900 w-4 h-4" />
                <span>Mon - Sat: 9am - 6pm</span>
              </li>
            </ul>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4"
        >
          <p className="text-gray-500 text-sm font-medium">
            &copy; {new Date().getFullYear()} Legacy Design. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-neutral-900 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-neutral-900 transition-colors">Terms of Service</a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Footer;