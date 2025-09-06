import React from 'react';
import { Award, Trophy, Star, BookOpen } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      title: "Dean's List (3 Consecutive Years)",
      institution: "Bennett University",
      description: "Consistent academic excellence maintaining high CGPA",
      icon: Trophy,
      color: "from-yellow-500 to-orange-500"
    },
    {
      title: "Top 25% Finalist",
      institution: "Smart India Hackathon",
      description: "Selected among top performers in national level hackathon",
      icon: Award,
      color: "from-blue-500 to-purple-500"
    }
  ];

  const certifications = [
    {
      title: "Practical C++",
      provider: "Online Certification",
      icon: BookOpen,
      color: "from-green-500 to-teal-500"
    },
    {
      title: "Algorithmic Toolbox",
      provider: "Online Certification",
      icon: BookOpen,
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "JavaScript Programming Essentials",
      provider: "Online Certification",
      icon: BookOpen,
      color: "from-blue-500 to-cyan-500"
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-gray-800">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Achievements & <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Recognition</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Recognition of excellence in academics and professional development
          </p>
        </div>

        {/* Major Achievements */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <Star className="text-yellow-400" size={28} />
            Major Achievements
          </h3>
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="bg-gray-900/50 backdrop-blur-sm p-6 rounded-xl hover:bg-gray-900/70 transition-all duration-300 hover:scale-105 border border-gray-700/50">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${achievement.color} bg-opacity-20 mb-4`}>
                  <achievement.icon className="text-white" size={24} />
                </div>
                <h4 className="text-xl font-bold text-white mb-2">{achievement.title}</h4>
                <p className={`text-transparent bg-clip-text bg-gradient-to-r ${achievement.color} font-medium mb-3`}>
                  {achievement.institution}
                </p>
                <p className="text-gray-400">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <BookOpen className="text-blue-400" size={28} />
            Professional Certifications
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <div key={index} className="bg-gray-900/30 p-6 rounded-xl hover:bg-gray-900/50 transition-all duration-300 border border-gray-700/30 hover:border-gray-600/50">
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-r ${cert.color} bg-opacity-20 mb-4`}>
                  <cert.icon className="text-white" size={20} />
                </div>
                <h4 className="text-lg font-semibold text-white mb-2">{cert.title}</h4>
                <p className="text-gray-400 text-sm">{cert.provider}</p>
                <div className={`mt-3 h-1 bg-gradient-to-r ${cert.color} rounded-full opacity-60`}></div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-xl">
            <div className="text-3xl font-bold text-blue-400 mb-2">9.73</div>
            <div className="text-gray-400">CGPA</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-green-500/10 to-teal-500/10 rounded-xl">
            <div className="text-3xl font-bold text-green-400 mb-2">3</div>
            <div className="text-gray-400">Years on Dean's List</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-purple-500/10 to-pink-500/10 rounded-xl">
            <div className="text-3xl font-bold text-purple-400 mb-2">3+</div>
            <div className="text-gray-400">Certifications</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-yellow-500/10 to-orange-500/10 rounded-xl">
            <div className="text-3xl font-bold text-yellow-400 mb-2">Top 25%</div>
            <div className="text-gray-400">SIH Ranking</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;