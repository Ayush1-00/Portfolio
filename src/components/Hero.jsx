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
    <section id="skills" className="py-20 bg-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Skills</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div key={index} className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl hover:bg-gray-900/70 transition-all duration-300 hover:scale-105 border border-gray-700/50">
              <div className={`inline-block p-3 rounded-lg bg-gradient-to-r ${category.color} bg-opacity-20 mb-4`}>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-3 py-1 text-sm bg-gradient-to-r ${category.color} bg-opacity-10 text-white rounded-full border border-gray-600/30 hover:bg-opacity-20 transition-all duration-200`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Progress Bars for Key Skills */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Proficiency Level</h3>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              { skill: "React.js", level: 90 },
              { skill: "Node.js", level: 85 },
              { skill: "JavaScript", level: 88 },
              { skill: "Python", level: 82 },
              { skill: "MongoDB", level: 80 },
              { skill: "C++", level: 85 }
            ].map((item, index) => (
              <div key={index} className="bg-gray-900/30 p-4 rounded-lg">
                <div className="flex justify-between mb-2">
                  <span className="text-white font-medium">{item.skill}</span>
                  <span className="text-blue-400">{item.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000 ease-out"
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