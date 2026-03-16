export const Projects = () => {

  const projects = [
    {
      title: "Get Your Career",
      description: "A blogging platform for college students built with HTML, CSS and JavaScript.",
      link: "#"
    },
    {
      title: "HavenHub",
      description: "A property dealing platform built using the MERN stack.",
      link: "#"
    },
    {
      title: "Portfolio Website",
      description: "My personal developer portfolio created with React and Tailwind.",
      link: "#"
    }
  ];

  return (
    <section id="projects" className="py-20 px-6 bg-black text-white">

      <h2 className="text-4xl font-bold text-center mb-12">
        My Projects
      </h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">

        {projects.map((project, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:scale-105 transition"
          >
            <h3 className="text-2xl font-semibold mb-3">
              {project.title}
            </h3>

            <p className="text-gray-300 mb-4">
              {project.description}
            </p>

            <a
              href={project.link}
              className="text-purple-400 hover:underline"
            >
              View Project →
            </a>
          </div>
        ))}

      </div>
    </section>
  );
};
