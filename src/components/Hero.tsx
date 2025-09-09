import React from 'react';
import { Download, Linkedin, Mail, ChevronDown } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen bg-gradient-to-br from-dark-950 via-dark-900 to-dark-800 flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-accent-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-primary-600 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Profile Image */}
          <div className="mb-8 animate-fade-in">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-r from-accent-400 to-primary-500 p-1 shadow-2xl">
              <img 
                src="/images/_MG_8493.JPEG" 
                alt="Gbenga Jr Olaniyi"
                className="w-full h-full rounded-full object-cover"
                style={{ objectPosition: '50% 30%' }}
              />
            </div>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-100 mb-6 animate-slide-up">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-accent-400 to-primary-400 bg-clip-text text-transparent">
              Gbenga Jr Olaniyi
            </span>
          </h1>
          
          <h2 className="text-xl md:text-2xl text-gray-300 mb-8 animate-slide-up animation-delay-200">
            Full Stack Developer, System Administrator, IT Support Analyst
          </h2>

          {/* Subtext */}
          <p className="text-lg text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed animate-slide-up animation-delay-400">
            I build scalable, user-focused digital experiences across web, cloud, and IT infrastructure. 
            Combining creativity and technical expertise, I deliver modern solutions that bridge design and engineering.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up animation-delay-600">
            <a 
              href="/WEBRESUME.PDF" 
              download="WEBRESUME.PDF"
              className="group bg-gradient-to-r from-accent-600 to-primary-600 hover:from-accent-700 hover:to-primary-700 text-white px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-accent-500/25 flex items-center gap-2"
            >
              <Download className="w-5 h-5 group-hover:animate-bounce" />
              Download Resume
            </a>
            
            <a 
              href="https://www.linkedin.com/in/gbenga-jr-olaniyi/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group border-2 border-accent-400 text-accent-400 hover:bg-accent-400 hover:text-dark-900 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <Linkedin className="w-5 h-5" />
              View LinkedIn
            </a>
            
            <button 
              onClick={() => scrollToSection('contact')}
              className="group border-2 border-primary-400 text-primary-400 hover:bg-primary-400 hover:text-dark-900 px-8 py-4 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 flex items-center gap-2"
            >
              <Mail className="w-5 h-5" />
              Contact Me
            </button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown 
            className="w-8 h-8 text-gray-400 cursor-pointer hover:text-gray-100 transition-colors"
            onClick={() => scrollToSection('about')}
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;