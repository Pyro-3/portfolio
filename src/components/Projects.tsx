import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const [currentProject, setCurrentProject] = useState(0);

  const projects = [
    {
      title: "Studio Flows",
      description: "Your personalized wellness journey. Sync workouts with your cycle, explore tailored wellness tips, and connect with a community that understands your body's natural rhythms.",
      image: "/public/images/projects/Screenshot 2025-09-07 at 2.27.35 PM.png",
      tech: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
      liveUrl: "#",
      githubUrl: "https://github.com/Pyro-3"
    },
    {
      title: "TechTrainer",
      description: "A cutting-edge fitness platform designed for lifters at every stage—from beginner to elite. Features include tier-based training, workout generators, analytics, habit tracking, and motivational tools to elevate your fitness journey.",
      image: "/public/images/projects/Screenshot 2025-09-07 at 2.27.17 PM.png",
      tech: ["React", "TypeScript", "PostgreSQL", "AWS"],
      liveUrl: "#",
      githubUrl: "https://github.com/Pyro-3"
    },
    {
      title: "Hostwell",
      description: "A sleek hospitality website designed for hotels and rental businesses. Seamless booking system, responsive design, and optimized for excellent guest experience.",
      image: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=800",
      tech: ["HTML", "CSS", "JavaScript", "PHP"],
      liveUrl: "#",
      githubUrl: "https://github.com/Pyro-3"
    }
  ];

  const nextProject = () => {
    setCurrentProject((prev) => (prev + 1) % projects.length);
  };

  const prevProject = () => {
    setCurrentProject((prev) => (prev - 1 + projects.length) % projects.length);
  };

  return (
    <section id="projects" className="py-20 bg-dark-950">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-100 mb-16 animate-fade-in">
            Featured Projects
          </h2>
          
          <div className="relative">
            {/* Project Carousel */}
            <div className="bg-dark-800 border border-dark-600 rounded-2xl shadow-2xl overflow-hidden">
              <div className="md:flex">
                {/* Project Image */}
                <div className="md:w-1/2 relative overflow-hidden">
                  <img 
                    src={projects[currentProject].image}
                    alt={projects[currentProject].title}
                    className="w-full h-64 md:h-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                </div>
                
                {/* Project Details */}
                <div className="md:w-1/2 p-8 flex flex-col justify-center">
                  <h3 className="text-3xl font-bold text-gray-100 mb-4">
                    {projects[currentProject].title}
                  </h3>
                  
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {projects[currentProject].description}
                  </p>
                  
                  {/* Tech Stack */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-wide">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {projects[currentProject].tech.map((tech) => (
                        <span 
                          key={tech}
                          className="px-3 py-1 bg-accent-500/20 text-accent-300 border border-accent-500/50 rounded-full text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  {/* Project Links */}
                  <div className="flex gap-4">
                    <button className="flex items-center gap-2 bg-accent-600 hover:bg-accent-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </button>
                    <a 
                      href={projects[currentProject].githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 border-2 border-dark-600 hover:border-gray-500 text-gray-300 hover:text-gray-100 px-6 py-3 rounded-lg font-semibold transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      View Code
                    </a>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Navigation Arrows */}
            <button 
              onClick={prevProject}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-dark-700/90 hover:bg-dark-600 border border-dark-600 text-gray-300 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button 
              onClick={nextProject}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-dark-700/90 hover:bg-dark-600 border border-dark-600 text-gray-300 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            
            {/* Project Indicators */}
            <div className="flex justify-center mt-8 gap-2">
              {projects.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentProject(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentProject 
                      ? 'bg-accent-500 w-8' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;