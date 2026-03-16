export const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 bg-black text-white">

      <div className="max-w-5xl mx-auto">

        <h2 className="text-4xl font-bold text-center mb-12">
          Contact Me
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Contact Info */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">Let's Work Together</h3>

            <p className="text-gray-300">
              If you have a project idea, collaboration opportunity, or just
              want to connect, feel free to send me a message. I enjoy discussing
              technology, web development, and new ideas.
            </p>

            <div className="space-y-3 text-gray-300">
              <p>📧 Email: shobhit@example.com</p>
              <p>📍 Location: Uttar Pradesh, India</p>
              <p>💻 Role: Frontend / MERN Developer</p>
            </div>
          </div>

          {/* Contact Form */}
          <form className="space-y-5 p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10">

            <input
              type="text"
              placeholder="Your Name"
              className="w-full p-3 rounded-lg bg-black border border-white/10 focus:outline-none"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full p-3 rounded-lg bg-black border border-white/10 focus:outline-none"
            />

            <textarea
              rows="4"
              placeholder="Your Message"
              className="w-full p-3 rounded-lg bg-black border border-white/10 focus:outline-none"
            ></textarea>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-purple-500 hover:bg-purple-600 transition"
            >
              Send Message
            </button>

          </form>

        </div>

      </div>

    </section>
  );
};
