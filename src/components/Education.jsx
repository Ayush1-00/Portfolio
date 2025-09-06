import React from 'react';
import { GraduationCap, Calendar, MapPin, Star } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: "B.Tech Computer Science Engineering",
      institution: "Bennett University",
      location: "Greater Noida",
      period: "2022 — 2026",
      cgpa: "9.73",
      highlights: ["Dean's List for 3 consecutive years", "Top 1% of the batch", "Active in coding competitions"],
      color: "from-blue-500 to-purple-500"
    },
    {
      degree: "Class XII (CBSE)",
      institution: "Kanha Makhan Public School",
      location: "CBSE Board",
      period: "2022",
      cgpa: "95.8%",
      highlights: ["Mathematics Excellence", "Science Stream", "School Topper in Computer Science"],
      color: "from-green-500 to-teal-500"
    },
    {
      degree: "Class X (CBSE)",
      institution: "Kanha Makhan Public School",
      location: "CBSE Board",
      period: "2020",
      cgpa: "97.6%",
      highlights: ["Academic Excellence Award", "Perfect score in Mathematics", "Science Olympiad Participant"],
      color: "from-purple-500 to-pink-500"
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Educational <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Journey</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A foundation built on academic excellence and continuous learning
          </p>
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-8 hover:bg-gray-800/70 transition-all duration-300 border border-gray-700/50 hover:border-gray-600/50">
              <div className="grid lg:grid-cols-4 gap-6">
                <div className="lg:col-span-3">
                  <div className="flex flex-wrap items-start gap-4 mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${edu.color} bg-opacity-20`}>
                      <GraduationCap className="text-white" size={24} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-white mb-2">{edu.degree}</h3>
                      <p className={`text-lg font-medium text-transparent bg-clip-text bg-gradient-to-r ${edu.color}`}>
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 mb-6 text-gray-400">
                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={16} />
                      <span>{edu.location}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3">Key Highlights:</h4>
                    <ul className="space-y-2">
                      {edu.highlights.map((highlight, highlightIndex) => (
                        <li key={highlightIndex} className="flex items-center gap-2 text-gray-400">
                          <Star className="text-yellow-400 flex-shrink-0" size={16} />
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center">
                  <div className={`p-6 rounded-full bg-gradient-to-br ${edu.color} bg-opacity-10 border-4 border-gradient-to-r ${edu.color} border-opacity-30 mb-4`}>
                    <div className="text-center">
                      <div className={`text-gray-400 text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${edu.color}`}>
                        {edu.cgpa}
                      </div>
                      <div className="text-sm mt-1">
                        {edu.cgpa.includes('%') ? 'Percentage' : 'CGPA'}
                      </div>
                    </div>
                  </div>
                  
                  {index === 0 && (
                    <div className="text-center">
                      <div className="text-yellow-400 text-sm font-medium">Current</div>
                      <div className="text-gray-500 text-xs">In Progress</div>
                    </div>
                  )}
                </div>
              </div>

              {index === 0 && (
                <div className="mt-6 pt-6 border-t border-gray-700/50">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div>
                      <div className="text-xl font-bold text-blue-400">4th</div>
                      <div className="text-gray-400 text-sm">Current Year</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-green-400">Top 5%</div>
                      <div className="text-gray-400 text-sm">Class Rank</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-purple-400">CSE</div>
                      <div className="text-gray-400 text-sm">Specialization</div>
                    </div>
                    <div>
                      <div className="text-xl font-bold text-yellow-400">2026</div>
                      <div className="text-gray-400 text-sm">Graduation</div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Academic Timeline */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Academic Timeline</h3>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 rounded-full"></div>
            
            {education.map((edu, index) => (
              <div key={index} className={`flex items-center mb-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                  <div className="bg-gray-800/30 p-4 rounded-lg">
                    <h4 className="text-white font-bold">{edu.degree}</h4>
                    <p className="text-gray-400">{edu.institution}</p>
                    <p className="text-sm text-gray-500">{edu.period}</p>
                  </div>
                </div>
                
                <div className="relative z-10">
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-r ${edu.color} border-4 border-gray-900`}></div>
                </div>
                
                <div className="w-1/2"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;