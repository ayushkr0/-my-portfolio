'use client';

import { motion } from 'framer-motion';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Download, 
  ArrowRight, 
  ChevronDown,
  Brain,
  Sparkles,
  Code,
  Database,
  Globe
} from 'lucide-react';
import { useState } from 'react';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const projects = [
    {
      title: "CNN-based Lung Cancer Detection",
      description: "An AI-driven diagnostic system achieving 89.15% accuracy and reducing diagnosis time by 50%. Built with deep learning for early cancer detection in medical imaging.",
      tech: ["Python", "TensorFlow", "CNN", "Medical Imaging"],
      image: "/api/placeholder/400/250",
      link: "#"
    },
    {
      title: "Indian Sign Language Recognition",
      description: "A gesture-based communication tool with 90.68% accuracy to aid accessibility in healthcare. Enables seamless communication for the hearing-impaired community.",
      tech: ["Python", "Computer Vision", "TensorFlow", "OpenCV"],
      image: "/api/placeholder/400/250",
      link: "#"
    },
    {
      title: "AI-Powered Chess Engine",
      description: "A custom-built chess engine implementing Minimax with Alpha-Beta pruning, showcasing strong algorithmic problem-solving and game theory applications.",
      tech: ["Python", "Minimax Algorithm", "Alpha-Beta Pruning", "Game AI"],
      image: "/api/placeholder/400/250",
      link: "#"
    },
    {
      title: "Smart Study Cubicle",
      description: "An interactive, immersive workspace concept blending web interactivity and smooth animations for productivity enhancement and focused learning.",
      tech: ["React.js", "JavaScript", "CSS Animations", "Web Design"],
      image: "/api/placeholder/400/250",
      link: "#"
    }
  ];

  const skills = [
    { name: "Python", icon: Code, level: 95 },
    { name: "Machine Learning", icon: Brain, level: 90 },
    { name: "React.js", icon: Globe, level: 88 },
    { name: "TensorFlow", icon: Sparkles, level: 85 },
    { name: "PyTorch", icon: Brain, level: 85 },
    { name: "SQL", icon: Database, level: 82 },
    { name: "JavaScript", icon: Code, level: 80 },
    { name: "FastAPI", icon: Globe, level: 78 },
    { name: "Tailwind CSS", icon: Sparkles, level: 85 }
  ];

  return (
    <div className="min-h-screen" style={{backgroundColor: 'var(--color-background)'}}>
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-bold gradient-text"
            >
              Ayush Kumar
            </motion.div>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className={`capitalize nav-link`}
                  style={{
                    color: activeSection === section ? 'var(--color-accent)' : '#6b7280'
                  }}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 text-shadow">
              <span className="gradient-text">Ayush Kumar</span>
            </h1>
            <p className="text-2xl md:text-3xl font-semibold mb-4" style={{color: 'var(--color-accent)'}}>
              Building Intelligent Systems. Designing Impactful Experiences.
            </p>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Computer Science graduate passionate about AI/ML Engineering, creating intelligent solutions that bridge research with real-world applications
            </p>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <a 
              href="/resume.pdf" 
              download="Ayush_Kumar_Resume.pdf"
              className="glass-card hover-lift px-8 py-3 flex items-center gap-2 no-underline transition-all duration-300 hover:scale-105 hover:shadow-xl" 
              style={{color: 'var(--color-text)'}}
            >
              <Download size={20} />
              Download Resume
            </a>
            <button className="glass-card hover-lift px-8 py-3 flex items-center gap-2" style={{color: 'var(--color-text)'}}>
              View Projects
              <ArrowRight size={20} />
            </button>
          </motion.div>
        </div>
        
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown size={24} style={{color: 'var(--color-accent)'}} />
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">About Me</h2>
            <p className="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              I am Ayush Kumar, a Computer Science graduate passionate about building intelligent solutions as an aspiring AI/ML Engineer. 
              My expertise lies in machine learning, AI model development, and creating seamless user experiences through modern web technologies.
              <br /><br />
              I specialize in Python, SQL, JavaScript, and frameworks like React.js, FastAPI, Tailwind CSS, TensorFlow, and PyTorch. 
              My projects span diverse domains—from healthcare to gaming and productivity—each reflecting innovation and problem-solving.
              <br /><br />
              I am driven to bridge AI research with real-world applications, crafting solutions that not only perform but also create meaningful impact.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-card hover-glow"
            >
              <h3 className="text-2xl font-bold mb-4 gradient-text">Experience</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold" style={{color: 'var(--color-accent)'}}>AI/ML Projects Portfolio</h4>
                  <p className="text-gray-500">Personal Development • 2023 - Present</p>
                  <p className="text-sm text-gray-600 mt-2">
                    Developed multiple AI/ML projects including medical diagnosis systems, 
                    computer vision applications, and intelligent game engines.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold" style={{color: 'var(--color-accent)'}}>Full-Stack Development</h4>
                  <p className="text-gray-500">Web Technologies • 2022 - Present</p>
                  <p className="text-sm text-gray-600 mt-2">
                    Built modern web applications using React.js, FastAPI, and Tailwind CSS, 
                    focusing on seamless user experiences and responsive design.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="glass-card hover-glow"
            >
              <h3 className="text-2xl font-bold mb-4 gradient-text">Education</h3>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold" style={{color: 'var(--color-accent)'}}>Bachelor&apos;s in Computer Science</h4>
                  <p className="text-gray-500">Graduate • 2024</p>
                  <p className="text-sm text-gray-600 mt-2">
                    Specialized in Artificial Intelligence, Machine Learning, and Software Development
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold" style={{color: 'var(--color-accent)'}}>AI/ML Specialization</h4>
                  <p className="text-gray-500">Self-Directed Learning • Ongoing</p>
                  <p className="text-sm text-gray-600 mt-2">
                    Continuous learning in deep learning, computer vision, and modern web technologies
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Skills & Expertise</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              My technical expertise spans across various domains of artificial intelligence and machine learning
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card skill-card"
              >
                <div className="flex items-center gap-3 mb-4">
                  <skill.icon className="text-accent" size={24} />
                  <h3 className="text-xl font-semibold text-text">{skill.name}</h3>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="bg-gradient-to-r from-accent to-blue-600 h-2 rounded-full"
                  />
                </div>
                <p className="text-sm text-gray-500 mt-2">{skill.level}% proficiency</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Featured Projects</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore my latest work in machine learning, computer vision, and AI applications
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass-card hover-lift group"
              >
                <div className="aspect-video bg-gradient-to-br from-accent/20 to-blue-600/20 rounded-lg mb-4 flex items-center justify-center">
                  <Globe size={48} className="text-accent" />
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors text-text">
                  {project.title}
                </h3>
                <p className="text-gray-600 mb-4 text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-accent/20 text-accent text-xs rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <button className="flex items-center gap-2 text-accent hover:text-blue-600 transition-colors">
                  View Project
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6 gradient-text">Get In Touch</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Let&apos;s collaborate on your next AI project or discuss opportunities
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass-card text-center"
          >
            <div className="grid md:grid-cols-3 gap-8">
              <a href="mailto:ayush20104@gmail.com" className="flex flex-col items-center gap-4 contact-item no-underline">
                <Mail size={32} style={{color: 'var(--color-accent)'}} />
                <div>
                  <h3 className="font-semibold mb-2" style={{color: 'var(--color-text)'}}>Email</h3>
                  <p className="text-gray-600">ayush20104@gmail.com</p>
                </div>
              </a>
              <a href="https://www.linkedin.com/in/ayuxh/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-4 contact-item no-underline">
                <Linkedin size={32} style={{color: 'var(--color-accent)'}} />
                <div>
                  <h3 className="font-semibold mb-2" style={{color: 'var(--color-text)'}}>LinkedIn</h3>
                  <p className="text-gray-600">linkedin.com/in/ayuxh</p>
                </div>
              </a>
              <a href="https://github.com/ayushkr0" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-4 contact-item no-underline">
                <Github size={32} style={{color: 'var(--color-accent)'}} />
                <div>
                  <h3 className="font-semibold mb-2" style={{color: 'var(--color-text)'}}>GitHub</h3>
                  <p className="text-gray-600">github.com/ayushkr0</p>
                </div>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-gray-200">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-500">
            © 2024 Ayush Kumar. Built with Next.js, Tailwind CSS, and Framer Motion.
          </p>
        </div>
      </footer>
    </div>
  );
}