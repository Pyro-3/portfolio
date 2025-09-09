import React from 'react';
import { Award, Shield, Cloud, Server, Network, ExternalLink } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    {
      title: "CompTIA A+",
      icon: <Shield className="w-8 h-8" />,
      color: "from-red-500 to-pink-500",
      description: "Computer hardware and software fundamentals",
      credlyUrl: "https://www.credly.com/badges/68153e82-5fa4-4dd6-8e39-f43b394f71b2/public_url"
    },
    {
      title: "Cisco Certified Network Associate (CCNA)",
      icon: <Network className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-500",
      description: "Networking fundamentals and Cisco technologies",
      credlyUrl: "https://cp.certmetrics.com/cisco/en/public/verify/credential"
    },
    {
      title: "AWS Cloud Solutions Architect",
      icon: <Cloud className="w-8 h-8" />,
      color: "from-orange-500 to-yellow-500",
      description: "AWS cloud architecture and best practices",
      credlyUrl: "https://www.coursera.org/account/accomplishments/specialization/Z8H8FB0ZPP6E"
    },
    {
      title: "Google Cyber Security",
      icon: <Shield className="w-8 h-8" />,
      color: "from-green-500 to-teal-500",
      description: "Cybersecurity principles and threat detection",
      credlyUrl: "https://www.coursera.org/account/accomplishments/specialization/GOFBY5L6RG2F"
    },
    {
      title: "Other Certifications",
      icon: <Award className="w-8 h-8" />,
      color: "from-purple-500 to-indigo-500",
      description: "Various IT and cloud technology certifications",
      credlyUrl: "https://www.linkedin.com/in/gbenga-jr-olaniyi/details/certifications/"
    }
  ];  return (
    <section id="certifications" className="py-20 bg-dark-900">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-100 mb-16 animate-fade-in">
            Certifications & Credentials
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => {
              const isClickable = cert.credlyUrl !== "#";
              const CertCard = ({ children }: { children: React.ReactNode }) => {
                if (isClickable) {
                  return (
                    <a
                      href={cert.credlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group bg-dark-800 border border-dark-600 rounded-xl p-6 shadow-lg hover:shadow-2xl hover:shadow-accent-500/10 transition-all duration-300 transform hover:-translate-y-2 hover:border-accent-500/50 animate-slide-up block cursor-pointer"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      {children}
                      <div className="mt-4 pt-4 border-t border-dark-600 flex items-center justify-between">
                        <div className="flex items-center text-sm text-gray-500">
                          <Award className="w-4 h-4 mr-2" />
                          Certified Professional
                        </div>
                        <ExternalLink className="w-4 h-4 text-accent-400 group-hover:text-accent-300 transition-colors" />
                      </div>
                    </a>
                  );
                } else {
                  return (
                    <div 
                      className="group bg-dark-800 border border-dark-600 rounded-xl p-6 shadow-lg hover:shadow-2xl hover:shadow-accent-500/10 transition-all duration-300 transform hover:-translate-y-2 hover:border-accent-500/50 animate-slide-up"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      {children}
                      <div className="mt-4 pt-4 border-t border-dark-600">
                        <div className="flex items-center text-sm text-gray-500">
                          <Award className="w-4 h-4 mr-2" />
                          Certified Professional
                        </div>
                      </div>
                    </div>
                  );
                }
              };

              return (
                <CertCard key={cert.title}>
                  <div className={`w-16 h-16 bg-gradient-to-r ${cert.color} rounded-lg flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                    {cert.icon}
                  </div>
                  
                  <h3 className="text-lg font-semibold text-gray-100 mb-3 group-hover:text-accent-400 transition-colors">
                    {cert.title}
                  </h3>
                  
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {cert.description}
                  </p>
                </CertCard>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;