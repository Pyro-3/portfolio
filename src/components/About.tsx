import React from 'react';
import { Code, Cloud, Shield, Wrench } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-dark-900">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-100 mb-16 animate-fade-in">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-left">
              <p className="text-lg text-gray-300 leading-relaxed mb-6">
                Collaborative System Administrator & Technical Support Specialist with 6+ years of experience in cloud security, 
                infrastructure management, and end-user support. Skilled in troubleshooting complex technical issues, configuring 
                LAN/WAN/VPN environments, and implementing firewall and MDR security controls.
              </p>
              
              <p className="text-lg text-gray-300 leading-relaxed">
                Proficient in virtualization (VMware, Hyper-V) and cloud platforms (Azure, Microsoft 365, AWS) with proven success 
                leading cloud migration, integration, and security hardening projects. Strong track record of cross-functional 
                collaboration, resolving 100+ monthly tickets, and driving business continuity through disaster recovery solutions. 
                Certified in CompTIA A+, CCNA, AWS Certified Solutions Architect, and Google Cyber Security.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6 animate-slide-right">
              <div className="text-center p-6 bg-gradient-to-br from-dark-800 to-dark-700 border border-dark-600 rounded-xl hover:shadow-lg hover:shadow-accent-500/10 transition-all hover:border-accent-500/50">
                <Code className="w-12 h-12 text-accent-400 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-100 mb-2">Web Development</h3>
                <p className="text-sm text-gray-400">Full-stack solutions with modern frameworks</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-dark-800 to-dark-700 border border-dark-600 rounded-xl hover:shadow-lg hover:shadow-primary-500/10 transition-all hover:border-primary-500/50">
                <Cloud className="w-12 h-12 text-primary-400 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-100 mb-2">Cloud & DevOps</h3>
                <p className="text-sm text-gray-400">AWS, Azure, Docker, and CI/CD pipelines</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-dark-800 to-dark-700 border border-dark-600 rounded-xl hover:shadow-lg hover:shadow-red-500/10 transition-all hover:border-red-500/50">
                <Shield className="w-12 h-12 text-red-400 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-100 mb-2">Cybersecurity</h3>
                <p className="text-sm text-gray-400">Network security and system protection</p>
              </div>
              
              <div className="text-center p-6 bg-gradient-to-br from-dark-800 to-dark-700 border border-dark-600 rounded-xl hover:shadow-lg hover:shadow-green-500/10 transition-all hover:border-green-500/50">
                <Wrench className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="font-semibold text-gray-100 mb-2">IT Infrastructure</h3>
                <p className="text-sm text-gray-400">Systems administration and virtualization</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;