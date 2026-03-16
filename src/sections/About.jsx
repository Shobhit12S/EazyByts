export const About = () => {
  return (
    <section id="about" className="py-20 px-6 bg-black text-white">

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Image */}
        <div className="flex justify-center">
          <img
            src="/myphoto.jpg"
            alt="Shobhit Kumar"
            className="w-72 h-72 object-cover rounded-2xl border border-white/10"
          />
        </div>

        {/* About Content */}
        <div>
          <h2 className="text-4xl font-bold mb-6">
            About Me
          </h2>

          <p className="text-gray-300 mb-4">
            Hello, I'm <span className="text-purple-400 font-semibold">Shobhit Kumar</span>. 
            I am a computer science student and a frontend developer who enjoys 
            building modern and responsive web applications using JavaScript 
            and React.
          </p>

          <p className="text-gray-300 mb-4">
            I have completed internships in the MERN stack at Digipodium and 
            Infoseek where I worked on real-world web development projects.
          </p>

          <p className="text-gray-300">
            Along with development, I also enjoy teaching computer science 
            concepts to students and continuously learning new technologies.
          </p>

          {/* Skills */}
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="px-3 py-1 bg-white/10 rounded-lg">HTML</span>
            <span className="px-3 py-1 bg-white/10 rounded-lg">CSS</span>
            <span className="px-3 py-1 bg-white/10 rounded-lg">JavaScript</span>
            <span className="px-3 py-1 bg-white/10 rounded-lg">React</span>
            <span className="px-3 py-1 bg-white/10 rounded-lg">Node.js</span>
            <span className="px-3 py-1 bg-white/10 rounded-lg">MongoDB</span>
          </div>

        </div>

      </div>

    </section>
  );
};
