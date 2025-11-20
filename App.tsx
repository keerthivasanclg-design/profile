import React, { useState, useEffect } from 'react';
import { ThreeBackground } from './components/ThreeBackground';
import { ChatInterface } from './components/ChatInterface';
import { ProjectCard } from './components/ProjectCard';
import { DEV_NAME, DEV_TITLE, PROJECTS, SKILLS } from './constants';
import { ChevronDown, Github, Linkedin, Mail, Terminal, Code2, Cpu, ExternalLink, Database, Server, Layout } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState('home');

  // Simple scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= -300 && rect.top <= 300) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen text-white relative selection:bg-emerald-500/30">
      <ThreeBackground />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 px-6 py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-4 bg-slate-900/30 backdrop-blur-md border border-white/5 rounded-2xl">
          <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-blue-400 flex items-center gap-2">
            <Terminal className="w-6 h-6 text-emerald-400" />
            {DEV_NAME}
          </div>
          <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
            {['Home', 'About', 'Projects', 'Contact'].map((item) => (
              <button 
                key={item}
                onClick={() => scrollTo(item.toLowerCase())}
                className={`hover:text-white transition-colors relative ${activeSection === item.toLowerCase() ? 'text-white after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-emerald-500 after:rounded-full' : ''}`}
              >
                {item}
              </button>
            ))}
          </div>
          <a 
            href="mailto:keerthivasan@example.com"
            className="px-5 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl text-sm font-medium transition-all"
          >
            Hire Me
          </a>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10">
        
        {/* Hero Section */}
        <section id="home" className="min-h-screen flex flex-col justify-center items-center px-6 relative">
          <div className="text-center max-w-4xl mx-auto animate-fade-in space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-sm font-medium mb-4">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              Full Stack JavaScript Developer
            </div>
            
            <h1 className="text-6xl md:text-8xl font-black tracking-tight leading-tight">
              Mastering the <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-blue-400 to-emerald-400">
                MERN Stack
              </span>
            </h1>
            
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Hi, I'm <span className="text-white font-semibold">{DEV_NAME}</span>. 
              I build scalable, high-performance web applications using MongoDB, Express, React, and Node.js.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <button 
                onClick={() => scrollTo('projects')}
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-semibold shadow-lg shadow-emerald-500/25 transition-all hover:scale-105"
              >
                View Work
              </button>
              <button 
                onClick={() => scrollTo('about')}
                className="px-8 py-4 bg-slate-800/50 hover:bg-slate-800 border border-slate-700 text-white rounded-xl font-semibold backdrop-blur-sm transition-all hover:scale-105"
              >
                About Me
              </button>
            </div>
          </div>

          <button 
            onClick={() => scrollTo('about')}
            className="absolute bottom-10 animate-bounce text-slate-500 hover:text-white transition-colors"
          >
            <ChevronDown className="w-8 h-8" />
          </button>
        </section>

        {/* About Section */}
        <section id="about" className="min-h-screen py-24 px-6 flex items-center bg-slate-950/30 backdrop-blur-[2px]">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-8">
                <h2 className="text-4xl font-bold flex items-center gap-3">
                  <Database className="w-8 h-8 text-green-400" />
                  About My Stack
                </h2>
                <p className="text-lg text-slate-300 leading-relaxed">
                  I specialize in the JavaScript ecosystem, leveraging the full MERN stack to build modern, 
                  dynamic web solutions. From designing flexible schemas in MongoDB to building RESTful APIs with Express 
                  and crafting responsive UIs with React.
                </p>
                <div className="flex gap-4 text-slate-400">
                   <div className="flex items-center gap-2"><Database className="w-4 h-4" /> MongoDB</div>
                   <div className="flex items-center gap-2"><Server className="w-4 h-4" /> Express</div>
                   <div className="flex items-center gap-2"><Layout className="w-4 h-4" /> React</div>
                   <div className="flex items-center gap-2"><Terminal className="w-4 h-4" /> Node.js</div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-white">Technical Proficiency</h3>
                  <div className="grid grid-cols-2 gap-4">
                    {SKILLS.map((skill) => (
                      <div key={skill.name} className="bg-slate-900/50 border border-slate-800 p-3 rounded-lg">
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium text-slate-200">{skill.name}</span>
                          <span className="text-sm text-emerald-400">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-emerald-500 to-blue-500" 
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="relative h-[500px] hidden md:block rounded-3xl overflow-hidden border border-slate-800 bg-slate-900/20 backdrop-blur-sm">
                 {/* 3D Visual Placeholder */}
                 <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center space-y-4">
                      <div className="w-32 h-32 mx-auto bg-gradient-to-tr from-emerald-500 to-blue-600 rounded-full blur-2xl opacity-50 animate-pulse-slow"></div>
                      <p className="text-slate-500 font-mono text-sm">Full Stack Architecture</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="min-h-screen py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-16">
              <h2 className="text-4xl font-bold flex items-center gap-3">
                <Code2 className="w-8 h-8 text-blue-400" />
                Recent Projects
              </h2>
              <button className="text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                View Github <ExternalLink className="w-4 h-4" />
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-32 px-6 bg-gradient-to-b from-transparent to-slate-900/80">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-5xl font-bold mb-6">Ready to Deploy?</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              I'm currently available for freelance projects and full-time roles. 
              Let's build something amazing together.
            </p>
            
            <div className="flex justify-center gap-6 py-8">
              <a href="#" className="p-4 bg-slate-800 hover:bg-emerald-600 rounded-2xl transition-all hover:-translate-y-1 group">
                <Github className="w-8 h-8 text-slate-300 group-hover:text-white" />
              </a>
              <a href="#" className="p-4 bg-slate-800 hover:bg-blue-600 rounded-2xl transition-all hover:-translate-y-1 group">
                <Linkedin className="w-8 h-8 text-slate-300 group-hover:text-white" />
              </a>
              <a href="mailto:keerthivasan@example.com" className="p-4 bg-slate-800 hover:bg-green-600 rounded-2xl transition-all hover:-translate-y-1 group">
                <Mail className="w-8 h-8 text-slate-300 group-hover:text-white" />
              </a>
            </div>

           
          </div>
        </section>

      </main>

      <ChatInterface />
    </div>
  );
};

export default App;