import { motion } from "framer-motion";

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black text-white">

      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/30 via-blue-600/20 to-transparent blur-3xl"></div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-6 max-w-3xl">

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold mb-6"
        >
          Hi, I'm <span className="text-purple-400">Shobhit Kumar</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-lg text-gray-300 mb-8"
        >
          Frontend Developer specializing in React and modern web technologies.
          I build fast, responsive, and beautiful web experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="flex gap-4 justify-center"
        >
          <a
            href="#projects"
            className="px-6 py-3 rounded-xl bg-purple-500 hover:bg-purple-600 transition"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-6 py-3 rounded-xl border border-purple-400 hover:bg-purple-500/20 transition"
          >
            Contact Me
          </a>
        </motion.div>

      </div>

    </section>
  );
};