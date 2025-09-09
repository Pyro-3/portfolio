import React from 'react';
import { Download, Linkedin, FileText, User, Github } from 'lucide-react';

const Resume = () => {
  return (
    <section id="resume" className="py-20 bg-dark-800">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-100 mb-8 animate-fade-in">
            Resume & Professional Profile
          </h2>
          
          <p className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto">
            Download my complete resume or connect with me on LinkedIn and GitHub to learn more about my 
            professional experience, education, and career achievements.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Resume Download Card */}
            <div className="bg-dark-700 border border-dark-600 rounded-xl p-8 shadow-lg hover:shadow-2xl hover:shadow-accent-500/10 transition-all duration-300 transform hover:-translate-y-2 hover:border-accent-500/50 animate-slide-left">
              <div className="w-16 h-16 bg-gradient-to-r from-accent-500 to-primary-500 rounded-lg flex items-center justify-center text-white mb-6 mx-auto">
                <FileText className="w-8 h-8" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-100 mb-4">
                Download Resume
              </h3>
              
              <p className="text-gray-400 mb-6 text-sm">
                Get my complete professional resume with detailed work experience, 
                education, certifications, and technical skills.
              </p>
              
              <a 
                href="/WEBRESUME.PDF" 
                download="WEBRESUME.PDF"
                className="group bg-gradient-to-r from-accent-600 to-primary-600 hover:from-accent-700 hover:to-primary-700 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-accent-500/25 flex items-center gap-2 mx-auto text-sm"
              >
                <Download className="w-4 h-4 group-hover:animate-bounce" />
                Download PDF
              </a>
            </div>
            
            {/* LinkedIn Profile Card */}
            <div className="bg-dark-700 border border-dark-600 rounded-xl p-8 shadow-lg hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 transform hover:-translate-y-2 hover:border-blue-500/50 animate-slide-up">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center text-white mb-6 mx-auto">
                <Linkedin className="w-8 h-8" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-100 mb-4">
                LinkedIn Profile
              </h3>
              
              <p className="text-gray-400 mb-6 text-sm">
                Connect with me on LinkedIn to see my professional network, 
                recommendations, and latest career updates.
              </p>
              
              <a 
                href="https://www.linkedin.com/in/gbenga-jr-olaniyi/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group border-2 border-blue-600 text-blue-400 hover:bg-blue-600 hover:text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2 mx-auto text-sm"
              >
                <User className="w-4 h-4" />
                Visit LinkedIn
              </a>
            </div>

            {/* GitHub Profile Card */}
            <div className="bg-dark-700 border border-dark-600 rounded-xl p-8 shadow-lg hover:shadow-2xl hover:shadow-gray-500/10 transition-all duration-300 transform hover:-translate-y-2 hover:border-gray-500/50 animate-slide-right">
              <div className="w-16 h-16 bg-gradient-to-r from-gray-700 to-gray-900 rounded-lg flex items-center justify-center text-white mb-6 mx-auto">
                <Github className="w-8 h-8" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-100 mb-4">
                GitHub Portfolio
              </h3>
              
              <p className="text-gray-400 mb-6 text-sm">
                View my code repositories, contributions, and open-source 
                projects on GitHub.
              </p>
              
              <a 
                href="https://github.com/Pyro-3" 
                target="_blank" 
                rel="noopener noreferrer"
                className="group border-2 border-gray-600 text-gray-400 hover:bg-gray-600 hover:text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2 mx-auto text-sm"
              >
                <Github className="w-4 h-4" />
                Visit GitHub
              </a>
            </div>
          </div>
          
          {/* Career Timeline Preview */}
          <div className="bg-dark-700 border border-dark-600 rounded-xl p-8 shadow-lg animate-fade-in">
            <h3 className="text-2xl font-semibold text-gray-100 mb-8">
              Career Highlights
            </h3>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-4 h-4 bg-accent-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="text-left">
                  <h4 className="font-semibold text-gray-100">System Administrator & Technical Support Specialist</h4>
                  <p className="text-gray-400 text-sm">6+ years of cloud security, infrastructure management, and end-user support</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-4 h-4 bg-primary-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="text-left">
                  <h4 className="font-semibold text-gray-100">Cloud Migration & Security Expert</h4>
                  <p className="text-gray-400 text-sm">Led cloud migration, integration, and security hardening projects</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-4 h-4 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="text-left">
                  <h4 className="font-semibold text-gray-100">Multiple Industry Certifications</h4>
                  <p className="text-gray-400 text-sm">CompTIA A+, CCNA, AWS Certified Solutions Architect, Google Cyber Security</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-4 h-4 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                <div className="text-left">
                  <h4 className="font-semibold text-gray-100">High-Volume Technical Support</h4>
                  <p className="text-gray-400 text-sm">Successfully resolved 100+ monthly tickets with excellent customer satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;