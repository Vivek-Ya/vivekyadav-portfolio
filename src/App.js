import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Moon, Sun, ExternalLink, Code, Database, Cloud, Wrench } from 'lucide-react';

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'stack', 'projects', 'certifications', 'about', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const techStack = {
    frontend: [
      { name: 'HTML5', icon: '🌐' },
      { name: 'CSS3', icon: '🎨' },
      { name: 'JavaScript', icon: '⚡' },
      { name: 'React.js', icon: '⚛️' },
      { name: 'Tailwind CSS', icon: '💨' }
    ],
    backend: [
      { name: 'Java', icon: '☕' },
      { name: 'Spring Boot', icon: '🍃' },
      { name: 'Node.js', icon: '🟢' }
    ],
    database: [
      { name: 'MongoDB', icon: '🍃' },
      { name: 'MySQL', icon: '🐬' }
    ],
    tools: [
      { name: 'Git', icon: '📦' },
      { name: 'GitHub', icon: '🐙' },
      { name: 'Docker', icon: '🐳' }
    ]
  };

  const projects = [
    {
      title: 'Multi-cloud File Storage Application',
      description: 'A scalable file storage solution supporting multiple cloud providers with automated backup and synchronization.',
      tech: ['React', 'Spring Boot', 'AWS', 'MongoDB'],
      github: 'https://github.com/Springboard-Internship-2024/Multi-cloud-File-Storage-Application_oct_2024/tree/Vivek',
      image: '🗂️'
    },
    {
      title: 'AI-Based Automated Trading Bot',
      description: 'Intelligent trading bot using machine learning algorithms to analyze market trends and execute trades automatically.',
      tech: ['Python', 'TensorFlow', 'Node.js', 'MySQL'],
      github: 'https://github.com/yourusername/project2',
      image: '🤖'
    },
    {
      title: 'Real-Time Stock Market Prediction',
      description: 'Real-time prediction system using advanced analytics and historical data to forecast stock market movements.',
      tech: ['React', 'Express.js', 'MongoDB', 'ML'],
      github: 'https://github.com/yourusername/project3',
      image: '📈'
    }
  ];

  const certifications = [
    {
      name: 'JGenerative AI Foundations Certificate',
      org: 'upGrad',
      date: '8th October, 2025',
      icon: '🎓',
      link: 'https://www.upgrad.com/lxp/learner/certificate/program/68a30c84cb8181e0ff5ca94d'
    }
    //{
      //name: 'AWS Certified Solutions Architect',
      //org: 'AWS',
      //date: 'May 2025',
      //icon: '☁️',
      //link: 'https://aws.amazon.com/verification'
    //},
   // {
      //name: 'React Advanced Concepts',
      //org: 'Udemy',
      //date: 'April 2025',
      //icon: '⚛️',
      //link: 'https://udemy.com/certificate/your-cert'
    //},
    //{
      //name: 'Docker & Kubernetes',
     // org: 'LinkedIn Learning',
     // date: 'March 2025',
      //icon: '🐳',
     // link: 'https://linkedin.com/learning/certificates'
    //}
  ];

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'}`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${darkMode ? 'bg-gray-900/95' : 'bg-white/95'} backdrop-blur-sm shadow-lg`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">
            VY
          </div>
          <div className="flex gap-8 items-center">
            <button onClick={() => scrollToSection('home')} className={`hover:text-cyan-500 transition-colors ${activeSection === 'home' ? 'text-cyan-500' : ''}`}>Home</button>
            <button onClick={() => scrollToSection('stack')} className={`hover:text-cyan-500 transition-colors ${activeSection === 'stack' ? 'text-cyan-500' : ''}`}>Stack</button>
            <button onClick={() => scrollToSection('projects')} className={`hover:text-cyan-500 transition-colors ${activeSection === 'projects' ? 'text-cyan-500' : ''}`}>Projects</button>
            <button onClick={() => scrollToSection('certifications')} className={`hover:text-cyan-500 transition-colors ${activeSection === 'certifications' ? 'text-cyan-500' : ''}`}>Certifications</button>
            <button onClick={() => scrollToSection('about')} className={`hover:text-cyan-500 transition-colors ${activeSection === 'about' ? 'text-cyan-500' : ''}`}>About</button>
            <button onClick={() => scrollToSection('contact')} className={`hover:text-cyan-500 transition-colors ${activeSection === 'contact' ? 'text-cyan-500' : ''}`}>Contact</button>
            <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className={`min-h-screen flex items-center justify-center relative overflow-hidden ${darkMode ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900' : 'bg-gradient-to-br from-gray-100 via-white to-gray-100'}`}>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v6h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }} />
        </div>
        <div className="max-w-5xl mx-auto px-6 text-center z-10">
          <div className="mb-8 animate-fade-in">
            <div className="inline-block text-6xl mb-4">👨‍💻</div>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-6 animate-fade-in">
            Hi, I'm <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Vivek Yadav</span>
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-gray-600 dark:text-gray-300 animate-fade-in">
            Full Stack Developer | Cloud Enthusiast | Problem Solver
          </p>
          <p className="text-lg mb-12 max-w-2xl mx-auto text-gray-500 dark:text-gray-400 animate-fade-in">
            Crafting innovative solutions with modern technologies. Passionate about building scalable applications and exploring the latest in tech.
          </p>
          <button 
            onClick={() => scrollToSection('contact')}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:shadow-2xl hover:scale-105 transition-all duration-300 animate-fade-in"
          >
            Get In Touch
          </button>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section id="stack" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            My <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Tech Stack</span>
          </h2>
          
          {Object.entries(techStack).map(([category, items]) => (
            <div key={category} className="mb-12">
              <h3 className="text-2xl font-semibold mb-6 capitalize flex items-center gap-2">
                {category === 'frontend' && <Code className="text-cyan-500" />}
                {category === 'backend' && <Wrench className="text-blue-500" />}
                {category === 'database' && <Database className="text-green-500" />}
                {category === 'cloud' && <Cloud className="text-purple-500" />}
                {category === 'tools' && <Github className="text-orange-500" />}
                {category}
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {items.map((tech, idx) => (
                  <div
                    key={idx}
                    className={`p-6 rounded-xl text-center transition-all duration-300 hover:scale-110 hover:shadow-2xl cursor-pointer ${
                      darkMode ? 'bg-gray-700 hover:bg-gradient-to-br hover:from-cyan-500/20 hover:to-blue-600/20' : 'bg-gray-50 hover:bg-gradient-to-br hover:from-cyan-50 hover:to-blue-50'
                    }`}
                  >
                    <div className="text-5xl mb-3">{tech.icon}</div>
                    <div className="font-semibold">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Featured <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Projects</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, idx) => (
              <div
                key={idx}
                className={`rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl ${
                  darkMode ? 'bg-gray-800' : 'bg-white'
                }`}
              >
                <div className={`h-48 flex items-center justify-center text-8xl ${darkMode ? 'bg-gray-700' : 'bg-gradient-to-br from-cyan-100 to-blue-100'}`}>
                  {project.image}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                  <p className={`mb-4 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 bg-cyan-500/20 text-cyan-500 rounded-full text-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={project.github}
                    className="inline-flex items-center gap-2 text-cyan-500 hover:text-blue-600 transition-colors"
                  >
                    <Github size={20} />
                    View on GitHub
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Certifications</span>
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <a
                key={idx}
                href={cert.link}
                className={`p-6 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl block ${
                  darkMode ? 'bg-gray-700 hover:bg-gradient-to-br hover:from-cyan-500/20 hover:to-blue-600/20' : 'bg-gray-50 hover:bg-gradient-to-br hover:from-cyan-50 hover:to-blue-50'
                }`}
              >
                <div className="text-5xl mb-4">{cert.icon}</div>
                <h3 className="font-bold mb-2">{cert.name}</h3>
                <p className="text-cyan-500 text-sm mb-1">{cert.org}</p>
                <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>{cert.date}</p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-20 ${darkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            About <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Me</span>
          </h2>
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-shrink-0">
              <div className="w-64 h-64 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-8xl animate-bounce-slow">
                💡
              </div>
            </div>
            <div>
              <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                I'm a passionate Java Full Stack Developer with a strong foundation in modern web technologies. 
                As a fresher in the tech industry, I bring enthusiasm, fresh perspectives, and a commitment to continuous learning.
              </p>
              <p className={`text-lg mb-6 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                My journey in technology is driven by curiosity and a desire to create meaningful solutions. I specialize in 
                building scalable applications using React, Spring Boot and MySql.
              </p>
              <p className={`text-lg ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, 
                or learning about the latest trends in AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-20 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-4xl font-bold text-center mb-16">
            Get In <span className="bg-gradient-to-r from-cyan-500 to-blue-600 bg-clip-text text-transparent">Touch</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-semibold mb-6">Let's Connect</h3>
              <p className={`mb-8 ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              <div className="space-y-4">
                <a href="mailto:yyyyvivek0911@gmail.com" className="flex items-center gap-3 text-lg hover:text-cyan-500 transition-colors">
                  <Mail size={24} />
                  yyyyvivek0911@gmail.com
                </a>
                <a href="https://www.linkedin.com/in/vivekya/" className="flex items-center gap-3 text-lg hover:text-cyan-500 transition-colors">
                  <Linkedin size={24} />
                  LinkedIn Profile
                </a>
                <a href="https://github.com/Vivek-Ya" className="flex items-center gap-3 text-lg hover:text-cyan-500 transition-colors">
                  <Github size={24} />
                  GitHub Profile
                </a>
              </div>
            </div>
            <div>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100'} focus:outline-none focus:ring-2 focus:ring-cyan-500`}
                />
                <input
                  type="email"
                  placeholder="Your Email"
                  className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100'} focus:outline-none focus:ring-2 focus:ring-cyan-500`}
                />
                <textarea
                  rows="5"
                  placeholder="Your Message"
                  className={`w-full px-4 py-3 rounded-lg ${darkMode ? 'bg-gray-700 text-white' : 'bg-gray-100'} focus:outline-none focus:ring-2 focus:ring-cyan-500`}
                />
                <button className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 ${darkMode ? 'bg-gray-900' : 'bg-gray-900 text-white'}`}>
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex justify-center gap-6 mb-4">
            <a href="https://www.linkedin.com/in/vivekya/" className="hover:text-cyan-500 transition-colors">
              <Linkedin size={24} />
            </a>
            <a href="https://github.com/Vivek-Ya" className="hover:text-cyan-500 transition-colors">
              <Github size={24} />
            </a>
            <a href="mailto:yyyyvivek0911@gmail.com" className="hover:text-cyan-500 transition-colors">
              <Mail size={24} />
            </a>
          </div>
          <p className="text-gray-400">
            © 2025 Vivek Yadav. All rights reserved.
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }

        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        * {
          font-family: 'Poppins', 'Roboto', sans-serif;
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>
    </div>
  );
}