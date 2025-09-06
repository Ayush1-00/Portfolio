import React from 'react';
import { ExternalLink, Github, Calendar, Code } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Gym Grove",
      period: "Jan 2024 — Apr 2024",
      description: "Built a responsive fitness website with calorie tracking, custom calories requirement, and exercise search using public APIs.",
      techStack: ["React.js", "Axios", "Tailwind CSS", "Node.js", "MongoDB"],
      liveUrl: "gymgrove.netlify.app",
      features: [
        "Calorie tracking system",
        "Custom calorie requirements",
        "Exercise search with public APIs",
        "Responsive design"
      ],
      color: "from-green-500 to-emerald-500"
    },
    {
      title: "HostelShare Platform",
      period: "Dec 2024 — Mar 2025",
      description: "Developed a full-stack web app to reduce meal QR code wastage by allowing students to donate and claim unused meal QRs securely.",
      techStack: ["React.js", "Chakra UI", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Multer", "Axios"],
      liveUrl:"hostel-share-tau.vercel.app/",
      features: [
        "JWT-authenticated uploads",
        "Travel-sharing system",
        "QR code management",
        "Secure file uploads with Multer",
        "Cost-effective commuting solutions"
      ],
      color: "from-blue-500 to-purple-500"
    },
    {
      title: "Brain Domain",
      period: "Jul 2024 — Sep 2024",
      description: "Inclusive education platform for specially-abled children with real-time interaction tools.",
      techStack: ["React.js", "Python", "Flask", "OpenCV", "Render"],
      liveUrl: "braindomain.onrender.com",
      features: [
        "Speech Game for Autism",
        "Handwriting Practice module",
        "Sign Language Translator",
        "Real-time interaction tools",
        "Inclusive design principles"
      ],
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <section id="projects" className="py-32 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-blue-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-6xl md:text-7xl font-black text-white mb-8 leading-tight">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 animate-pulse drop-shadow-2xl">Projects</span>
          </h2>
          <p className="text-2xl text-gray-200 max-w-4xl mx-auto font-medium">
            Showcasing innovative solutions and technical expertise through real-world applications
          </p>
        </div>

        <div className="space-y-12">
          {projects.map((project, index) => (
            <div key={index} className="bg-gray-800/60 backdrop-blur-md rounded-2xl p-10 hover:bg-gray-800/80 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:scale-105 hover:-translate-y-2 border border-gray-700/60 hover:border-gray-600/80 group">
              <div className="grid lg:grid-cols-3 gap-10">
                <div className="lg:col-span-2">
                  <div className="flex flex-wrap items-center gap-6 mb-6">
                    <h3 className="text-3xl font-black text-white group-hover:text-blue-300 transition-colors duration-300">{project.title}</h3>
                    <div className="flex items-center gap-2 text-gray-300 bg-gray-700/50 px-3 py-1 rounded-full">
                      <Calendar size={18} />
                      <span className="text-sm font-medium">{project.period}</span>
                    </div>
                  </div>

                  <p className="text-gray-200 mb-8 leading-relaxed text-lg font-medium">
                    {project.description}
                  </p>

                  <div className="mb-8">
                    <h4 className="text-white font-black mb-4 text-lg">Key Features:</h4>
                    <ul className="grid md:grid-cols-2 gap-3">
                      {project.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center gap-3 text-gray-200">
                          <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full shadow-lg shadow-blue-400/50"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-6">
                    {project.liveUrl && (
                      <a 
                        href={`https://${project.liveUrl}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r ${project.color} text-white rounded-2xl hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-500 hover:scale-110 hover:-translate-y-1 font-bold border border-blue-400/30`}
                      >
                        <ExternalLink size={20} />
                        Live Demo
                      </a>
                    )}
                    <button className="inline-flex items-center gap-3 px-8 py-4 border-2 border-gray-500 text-gray-200 rounded-2xl hover:bg-gray-700 hover:border-gray-400 hover:shadow-xl transition-all duration-500 hover:scale-110 hover:-translate-y-1 font-bold backdrop-blur-md">
                      <Github size={20} />
                      Source Code
                    </button>
                  </div>
                </div>

                <div className="space-y-8">
                  <div>
                    <h4 className="text-white font-black mb-4 flex items-center gap-3 text-lg">
                      <Code size={22} />
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-3">
                      {project.techStack.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-4 py-2 text-sm font-medium bg-gray-700/60 text-gray-200 rounded-full border border-gray-600/60 hover:bg-gray-600/60 hover:scale-105 transition-all duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className={`p-6 rounded-2xl bg-gradient-to-br ${project.color} bg-opacity-20 border border-gray-600/40 hover:scale-105 transition-all duration-300 shadow-lg`}>
                    <div className="text-center">
                      <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${project.color} bg-opacity-30 flex items-center justify-center shadow-lg`}>
                        <Code className="text-white" size={24} />
                      </div>
                      <p className="text-gray-200 font-semibold">Full-Stack Implementation</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <a href="#contact" className="inline-flex items-center gap-4 px-12 py-6 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 text-white rounded-2xl hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-500 hover:scale-110 hover:-translate-y-2 font-bold text-xl border border-blue-400/30">
            <span>Let's Discuss Your Project</span>
            <ExternalLink size={24} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;