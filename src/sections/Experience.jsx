export const Experience = () => {

  const experiences = [
    {
      company: "Digipodium",
      role: "MERN Stack Intern",
      duration: "2023",
      description:
        "Worked on full-stack web applications using MongoDB, Express, React and Node.js. Built responsive UI components and integrated APIs."
    },
    {
      company: "Infoseek",
      role: "MERN Stack Intern",
      duration: "2024",
      description:
        "Developed modern web interfaces using React and JavaScript. Collaborated on frontend features and improved website performance."
    },
    {
      company: "Ratna Devi School",
      role: "Computer Teacher",
      duration: "Present",
      description:
        "Teaching basic computer science concepts including programming, networking and practical technology skills to students."
    }
  ];

  return (
    <section id="experience" className="py-20 px-6 bg-black text-white">

      <h2 className="text-4xl font-bold text-center mb-12">
        Experience
      </h2>

      <div className="max-w-4xl mx-auto space-y-8">

        {experiences.map((exp, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:scale-105 transition"
          >
            <h3 className="text-2xl font-semibold">
              {exp.role}
            </h3>

            <p className="text-purple-400">
              {exp.company} • {exp.duration}
            </p>

            <p className="text-gray-300 mt-3">
              {exp.description}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
};
