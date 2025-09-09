import React, { useState } from 'react';
import { Mail, Linkedin, Github, Send, MapPin, Phone } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 bg-dark-950">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-gray-100 mb-8 animate-fade-in">
            Let's Work Together
          </h2>
          
          <p className="text-xl text-gray-300 text-center mb-16 max-w-3xl mx-auto">
            I'm open to freelance projects, collaborations, and full-time opportunities. 
            If you're looking for a versatile IT professional and developer who can design, 
            build, and maintain modern solutions, let's connect.
          </p>
          
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div className="bg-dark-800 border border-dark-600 rounded-xl p-8 shadow-2xl animate-slide-left">
              <h3 className="text-2xl font-semibold text-gray-100 mb-6">
                Send Me a Message
              </h3>
              
                            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 text-gray-100 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors"
                    placeholder="Your full name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 text-gray-100 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors"
                    placeholder="your.email@example.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 bg-dark-700 border border-dark-600 text-gray-100 rounded-lg focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-colors resize-none"
                    placeholder="Tell me about your project or opportunity..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-accent-600 to-primary-600 hover:from-accent-700 hover:to-primary-700 text-white px-8 py-4 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:shadow-accent-500/25 flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
            </div>
            
            {/* Contact Information */}
            <div className="space-y-8 animate-slide-right">
              <div className="bg-gradient-to-br from-accent-600 to-primary-600 rounded-xl p-8 text-white">
                <h3 className="text-2xl font-semibold mb-6">
                  Get In Touch
                </h3>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <Mail className="w-6 h-6 text-accent-200" />
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-accent-200">o.gbgbengajr@gmail.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <MapPin className="w-6 h-6 text-accent-200" />
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-accent-200">Toronto / Remote</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <Phone className="w-6 h-6 text-accent-200" />
                    <div>
                      <p className="font-medium">Response Time</p>
                      <p className="text-accent-200">Within 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Social Links */}
              <div className="bg-dark-800 border border-dark-600 rounded-xl p-8 shadow-lg">
                <h3 className="text-2xl font-semibold text-gray-100 mb-6">
                  Connect With Me
                </h3>
                
                <div className="flex gap-4">
                  <a 
                    href="https://www.linkedin.com/in/gbenga-jr-olaniyi/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                  
                  <a 
                    href="https://github.com/Pyro-3" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center w-12 h-12 bg-gray-700 hover:bg-gray-800 text-white rounded-lg transition-colors"
                  >
                    <Github className="w-6 h-6" />
                  </a>
                  
                  <a 
                    href="mailto:o.gbgbengajr@gmail.com"
                    className="flex items-center justify-center w-12 h-12 bg-accent-600 hover:bg-accent-700 text-white rounded-lg transition-colors"
                  >
                    <Mail className="w-6 h-6" />
                  </a>
                </div>
                
                <div className="mt-6 p-4 bg-dark-700 rounded-lg border border-dark-600">
                  <p className="text-sm text-gray-300">
                    <strong>Availability:</strong> Open to new opportunities and collaborations. 
                    Let's discuss how we can work together to bring your ideas to life.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;