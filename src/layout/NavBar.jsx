
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Zap, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = ({ MainButtonText, MainButtonRoute, SubButtonText, SubButtonRoute }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
      <motion.nav
        layout
        initial={{ y: -100, opacity: 0 }}
        animate={{
          y: 0,
          opacity: 1,
        }}
        transition={{
          type: "spring",
          stiffness: 280,
          damping: 30,
          duration: 0.8
        }}
        className={`relative w-full max-w-3xl border bg-neutral-900/90 border-white/10 backdrop-blur-3xl shadow-2xl overflow-hidden ${isMobileMenuOpen ? "rounded-6xl" : "rounded-4xl"}`}>

        <motion.div layout className="flex flex-col w-full">
          <div className="flex items-center justify-between px-4 py-3">
            <motion.div layout="position" className="flex items-center gap-2 cursor-pointer group">
              <div className="relative p-2 rounded-xl bg-linear-to-tr from-indigo-600 to-violet-600">
                <Zap size={18} className="text-white fill-white" />
              </div>
              <span className="font-bold font-futuristic sm:text-2xl text-xl text-white pr-10">
                Interview <span className="text-indigo-400">Mate</span>
              </span>
            </motion.div>

            <motion.div layout="position" className="hidden md:flex items-center gap-6">

              {SubButtonText ? (<Link to={SubButtonRoute}>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                  className="px-5 py-2.5 text-sm font-semibold text-white/90 rounded-full border border-white/15 hover:bg-white/10 transition-all">
                  {SubButtonText}
                </motion.button>
              </Link>) : ("")}

              <Link to={MainButtonRoute}>
                <motion.button whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(79, 70, 229, 0.4)" }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative px-6 py-2.5 text-sm font-bold text-white overflow-hidden rounded-full bg-indigo-600 transition-all">
                  <div className="absolute inset-0 w-full h-full bg-linear-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer"
                    style={{ animation: 'shimmer 2s infinite' }} />
                  <div className="flex items-center gap-2 relative z-10">
                    {MainButtonText}
                  </div>
                  <div className="absolute inset-0 bg-linear-to-tr from-indigo-500 to-violet-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                </motion.button>
              </Link>

            </motion.div>

            <motion.button layout="position"
              className="md:hidden p-2 text-gray-300 hover:bg-white/10 rounded-full transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              whileTap={{ scale: 0.9 }}>

              <AnimatePresence mode="wait" initial={false}>
                {isMobileMenuOpen ? (
                  <motion.div
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <X size={20} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Menu size={20} />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          </div>

          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden px-4 pb-4 flex flex-col gap-3 overflow-hidden"
              >
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="h-px w-full bg-white/10 mb-2"
                />

                {SubButtonText ? (<Link to={SubButtonRoute}>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-3 border border-white/15 text-white font-semibold rounded-xl hover:bg-white/10 transition-all">
                    {SubButtonText}
                  </motion.button>
                </Link>) : ("")}

                <Link to={MainButtonRoute}>
                  <motion.button
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-500 transition-all flex justify-center items-center gap-2"
                  >
                    {MainButtonText}
                  </motion.button>
                </Link>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.nav>
    </div>
  );
};

export default Navbar;