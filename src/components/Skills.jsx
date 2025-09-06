import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["C++", "Python", "JavaScript", "Java", "SQL", "TypeScript"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "React.js", "Chakra UI", "Bootstrap", "Tailwind CSS", "Vite", "React Native"],
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express.js", "EJS", "RESTful APIs", "Socket.io"],
      color: "from-purple-500 to-indigo-500"
    },
    {
      title: "Databases",
      skills: ["MongoDB", "MySQL", "Firebase", "Local Storage", "JSON"],
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Dev Tools",
      skills: ["Git", "GitHub", "Postman", "Multer", "JWT", "Render", "Netlify", "VSCode"],
      color: "from-pink-500 to-rose-500"
    },
    {
      title: "Soft Skills",
      skills: ["Team Collaboration", "Agile", "Communication", "Leadership"],
      color: "from-teal-500 to-cyan-500"
    }
  ];

  return (
    <section id="skills" className="py-32 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-[500px] h-[500px] bg-purple-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-black text-white mb-8 leading-tight">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 animate-pulse drop-shadow-2xl">Skills</span>
          </h2>
          <p className="text-2xl text-gray-200 max-w-4xl mx-auto font-medium">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-gray-900/60 backdrop-blur-md p-8 rounded-2xl hover:bg-gray-900/80 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-110 hover:-translate-y-2 border border-gray-700/60 group">
              <div className={`inline-block p-4 rounded-2xl bg-gradient-to-r ${category.color} bg-opacity-30 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <h3 className="text-2xl font-black text-white">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-4 py-2 text-sm font-medium bg-gradient-to-r ${category.color} bg-opacity-20 text-white rounded-full border border-gray-600/40 hover:bg-opacity-30 hover:scale-105 hover:shadow-lg transition-all duration-300`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Progress Bars for Key Skills */}
        <div className="mt-24">
          <h3 className="text-4xl font-black text-white mb-12 text-center">Proficiency Level</h3>
          <div className="grid md:grid-cols-2 gap-10">
            {[
              { skill: "React.js", level: 80 },
              { skill: "Node.js", level: 90 },
              { skill: "JavaScript", level: 88 },
              { skill: "Python", level: 80 },
              { skill: "MongoDB", level: 80 },
              { skill: "C++", level: 95 }
            ].map((item, index) => (
              <div key={index} className="bg-gray-900/40 backdrop-blur-md p-6 rounded-2xl border border-gray-700/40 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20 transition-all duration-300">
                <div className="flex justify-between mb-4">
                  <span className="text-white font-bold text-lg">{item.skill}</span>
                  <span className="text-blue-400 font-black text-lg">{item.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 h-3 rounded-full transition-all duration-1000 ease-out shadow-lg shadow-blue-500/50"
                    style={{ width: `${item.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;