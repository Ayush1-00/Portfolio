import React from 'react';
import { Code2, Database, Globe, Smartphone, Zap, Target, Award, ArrowRight, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-32 bg-gradient-to-b from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-purple-500 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-500 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md border border-blue-400/40 rounded-full mb-8 shadow-xl shadow-blue-500/20">
            <Target className="w-5 h-5 text-blue-400 animate-pulse" />
            <span className="text-blue-400 text-sm font-semibold">About Me</span>
            <Sparkles className="w-4 h-4 text-yellow-400 animate-spin" />
          </div>
          <h2 className="text-6xl md:text-7xl font-black text-white mb-8 leading-tight">
            Crafting Digital <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 animate-pulse drop-shadow-2xl">Excellence</span>
          </h2>
          <p className="text-2xl text-gray-200 max-w-4xl mx-auto leading-relaxed font-medium">
            Passionate about creating innovative solutions and building scalable applications that make a difference
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center mb-24">
          <div>
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-gradient-to-br from-yellow-500/20 to-yellow-600/20 rounded-2xl">
                <Zap className="w-10 h-10 text-yellow-400 animate-pulse" />
              </div>
              <h3 className="text-4xl font-black text-white">Full-Stack Excellence</h3>
            </div>
            <p className="text-gray-200 mb-8 leading-relaxed text-xl font-medium">
              With a strong foundation in computer science and hands-on experience in modern technologies, 
              I specialize in creating end-to-end solutions that solve real-world problems. My expertise 
              spans across frontend frameworks, backend development, and database management.
            </p>
            <p className="text-gray-200 mb-10 leading-relaxed text-xl font-medium">
              Currently pursuing B.Tech in Computer Science Engineering at Bennett University with a 
              stellar <span className="text-blue-400 font-black bg-blue-400/20 px-3 py-1 rounded-lg">CGPA of 9.73</span>, I combine academic excellence with practical industry experience.
            </p>
            
            <div className="grid grid-cols-2 gap-8">
              <div className="text-center p-8 bg-gradient-to-br from-blue-500/30 to-blue-600/30 backdrop-blur-md border border-blue-400/40 rounded-2xl hover:scale-110 hover:shadow-2xl hover:shadow-blue-500/30 transition-all duration-500 group">
                <Award className="w-12 h-12 text-blue-400 mx-auto mb-4 group-hover:animate-bounce" />
                <h4 className="text-4xl font-black text-blue-400 mb-2">15+</h4>
                <p className="text-gray-200 font-semibold">Projects Completed</p>
              </div>
              <div className="text-center p-8 bg-gradient-to-br from-purple-500/30 to-purple-600/30 backdrop-blur-md border border-purple-400/40 rounded-2xl hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/30 transition-all duration-500 group">
                <Target className="w-12 h-12 text-purple-400 mx-auto mb-4 group-hover:animate-spin" />
                <h4 className="text-4xl font-black text-purple-400 mb-2">3+</h4>
                <p className="text-gray-200 font-semibold">Years Experience</p>
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="group flex items-start gap-8 p-8 bg-gradient-to-r from-gray-800/60 to-gray-700/60 backdrop-blur-md border border-gray-600/40 rounded-2xl hover:border-blue-400/60 hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-500 hover:scale-105">
              <div className="p-5 bg-gradient-to-br from-blue-500/30 to-blue-600/30 rounded-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg shadow-blue-500/20">
                <Globe className="text-blue-400" size={28} />
              </div>
              <div>
                <h4 className="text-white font-black text-xl mb-3">Frontend Development</h4>
                <p className="text-gray-200 text-lg">React.js, HTML5, CSS3, Tailwind CSS, Responsive Design</p>
              </div>
            </div>

            <div className="group flex items-start gap-8 p-8 bg-gradient-to-r from-gray-800/60 to-gray-700/60 backdrop-blur-md border border-gray-600/40 rounded-2xl hover:border-green-400/60 hover:shadow-2xl hover:shadow-green-500/20 transition-all duration-500 hover:scale-105">
              <div className="p-5 bg-gradient-to-br from-green-500/30 to-green-600/30 rounded-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg shadow-green-500/20">
                <Database className="text-green-400" size={28} />
              </div>
              <div>
                <h4 className="text-white font-black text-xl mb-3">Backend & Database</h4>
                <p className="text-gray-200 text-lg">Node.js, Express.js, MongoDB, MySQL, RESTful APIs</p>
              </div>
            </div>

            <div className="group flex items-start gap-8 p-8 bg-gradient-to-r from-gray-800/60 to-gray-700/60 backdrop-blur-md border border-gray-600/40 rounded-2xl hover:border-purple-400/60 hover:shadow-2xl hover:shadow-purple-500/20 transition-all duration-500 hover:scale-105">
              <div className="p-5 bg-gradient-to-br from-purple-500/30 to-purple-600/30 rounded-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg shadow-purple-500/20">
                <Code2 className="text-purple-400" size={28} />
              </div>
              <div>
                <h4 className="text-white font-black text-xl mb-3">Programming Languages</h4>
                <p className="text-gray-200 text-lg">C++, Python, JavaScript, TypeScript, Java, SQL</p>
              </div>
            </div>

            <div className="group flex items-start gap-8 p-8 bg-gradient-to-r from-gray-800/60 to-gray-700/60 backdrop-blur-md border border-gray-600/40 rounded-2xl hover:border-orange-400/60 hover:shadow-2xl hover:shadow-orange-500/20 transition-all duration-500 hover:scale-105">
              <div className="p-5 bg-gradient-to-br from-orange-500/30 to-orange-600/30 rounded-2xl group-hover:scale-125 group-hover:rotate-12 transition-all duration-500 shadow-lg shadow-orange-500/20">
                <Smartphone className="text-orange-400" size={28} />
              </div>
              <div>
                <h4 className="text-white font-black text-xl mb-3">Mobile & Tools</h4>
                <p className="text-gray-200 text-lg">React Native, Git, Postman, JWT, Socket.io</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Call to action */}
        <div className="text-center">
          <a href="#projects" className="inline-flex items-center gap-4 px-12 py-6 bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 rounded-2xl text-white font-bold text-xl hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-500 hover:scale-110 hover:-translate-y-2 border border-blue-400/30 backdrop-blur-md">
            <span>Let's Build Something Amazing Together</span>
            <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform duration-300" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default About;