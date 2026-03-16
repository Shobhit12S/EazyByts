import { motion } from "framer-motion";

export const Testimonials = () => {

  const testimonials = [
    {
      name: "Rahul Sharma",
      role: "Project Partner",
      message:
        "Shobhit is a very dedicated developer. His React skills and attention to detail helped our project run smoothly.",
      avatar: "https://i.pravatar.cc/100?img=12"
    },
    {
      name: "Amit Verma",
      role: "Senior Developer",
      message:
        "Working with Shobhit was a great experience. He learns technologies quickly and builds clean, efficient UI.",
      avatar: "https://i.pravatar.cc/100?img=32"
    },
    {
      name: "Neha Singh",
      role: "Client",
      message:
        "The website he built was fast, responsive and beautifully designed. I would happily collaborate again.",
      avatar: "https://i.pravatar.cc/100?img=48"
    }
  ];

  return (
    <section id="testimonials" className="relative py-24 px-6 bg-black text-white overflow-hidden">

      {/* soft glowing background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 via-blue-500/10 to-transparent blur-3xl"></div>

      <div className="relative max-w-6xl mx-auto">

        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
          What People Say
        </h2>

        <div className="grid md:grid-cols-3 gap-10">

          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{opacity:0, y:40}}
              whileInView={{opacity:1, y:0}}
              transition={{duration:0.6, delay:i*0.15}}
              className="relative p-8 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 hover:border-purple-400/40 hover:-translate-y-2 transition"
            >

              {/* quotation mark */}
              <span className="text-6xl absolute -top-5 left-5 text-purple-400 opacity-40">
                "
              </span>

              <p className="text-gray-300 leading-relaxed mb-8">
                {t.message}
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full border border-white/20"
                />

                <div>
                  <h4 className="font-semibold">{t.name}</h4>
                  <p className="text-sm text-purple-400">{t.role}</p>
                </div>
              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
};
