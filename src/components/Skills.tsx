import React from 'react';
import { 
  Code, 
  Terminal, 
  Database, 
  Cloud, 
  Palette, 
  Network,
  Globe,
  Server,
  Lock,
  GitBranch
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Web Development",
      icon: <Globe className="w-8 h-8" />,
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "Tailwind", "Bootstrap"],
      color: "from-accent-500 to-pink-500"
    },
    {
      title: "Scripting & Automation",
      icon: <Terminal className="w-8 h-8" />,
      skills: ["Bash", "PowerShell", "Python"],
      color: "from-green-500 to-teal-500"
    },
    {
      title: "Databases",
      icon: <Database className="w-8 h-8" />,
      skills: ["MySQL", "MongoDB", "PostgreSQL"],
      color: "from-primary-500 to-indigo-500"
    },
    {
      title: "Cloud & DevOps",
      icon: <Cloud className="w-8 h-8" />,
      skills: ["AWS", "Azure", "Docker", "Kubernetes", "CI/CD pipelines"],
      color: "from-cyan-500 to-primary-500"
    },
    {
      title: "Design & Tools",
      icon: <Palette className="w-8 h-8" />,
      skills: ["Git/GitHub", "Figma", "Postman", "VS Code", "Linux administration"],
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Networking & IT",
      icon: <Network className="w-8 h-8" />,
      skills: ["VMware/Hyper-V", "Windows Server", "Active Directory", "Network Security", "Firewalls"],
      color: "from-indigo-500 to-accent-500"
    }
  ];

  return (
    <section id="skills" className="py-20 bg-dark-800">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-100 mb-16 animate-fade-in">
            Skills & Expertise
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <div 
                key={category.title}
                className="group bg-dark-700 border border-dark-600 rounded-xl p-6 shadow-lg hover:shadow-2xl hover:shadow-accent-500/10 transition-all duration-300 transform hover:-translate-y-2 hover:border-accent-500/50 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${category.color} rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  {category.icon}
                </div>
                
                <h3 className="text-xl font-semibold text-gray-100 mb-4 group-hover:text-accent-400 transition-colors">
                  {category.title}
                </h3>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span 
                      key={skill}
                      className="px-3 py-1 bg-dark-600 text-gray-300 rounded-full text-sm hover:bg-accent-500/20 hover:text-accent-300 border border-dark-500 hover:border-accent-500/50 transition-colors cursor-default"
                      style={{ animationDelay: `${(index * 100) + (skillIndex * 50)}ms` }}
                    >
                      {skill}
                    </span>
                  ))}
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