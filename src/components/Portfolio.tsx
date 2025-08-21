import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Mail,
  Phone,
  MapPin,
  Code,
  GraduationCap,
  User,
  Globe,
  Github,
  Linkedin,
  Download,
  ChevronDown,
  Star
} from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollY, setScrollY] = useState(0);

  const skills = [
    { name: 'ReactJS', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'Tailwind CSS', level: 95 },
    { name: 'HTML/CSS', level: 90 },
    { name: 'Bootstrap', level: 80 },
    { name: 'MS Office', level: 85 }
  ];

  const education = [
    {
      degree: 'DIT (Diploma in Information Technology)',
      year: '2023',
      marks: '1060/1400',
      institution: 'KBTCE Peshawar',
      icon: '💻'
    },
    {
      degree: 'HSSC (Higher Secondary School Certificate)',
      year: '2024',
      marks: '947/1200',
      institution: 'BISE Peshawar',
      icon: '📚'
    },
    {
      degree: 'BS (Computer Science)',
      year: '2024-28',
      marks: 'Processing...',
      institution: 'Bacha Khan University Charsadda',
      icon: '🎓'
    },
    {
      degree: 'SSC (Secondary School Certificate)',
      year: '2022',
      marks: '928/1100',
      institution: 'BISE Peshawar',
      icon: '📚'
    },
    {
      degree: 'Hifz-ul-Quran',
      year: '2023',
      marks: '94/100',
      institution: 'Multan',
      icon: '📖'
    },
    {
      degree: 'Tajweed-ul-Quran',
      year: '2024',
      marks: '498/600',
      institution: 'Multan',
      icon: '🕌'
    }
  ];

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(sectionId);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground ">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrollY > 50 ? 'bg-background/90 backdrop-blur-md border-b border-border' : 'bg-transparent'
        }`}>
        <div className="container mx-auto px-6 py-4 bg-gray-800">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold text-gradient">Portfolio</div>
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'skills', 'education', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize font-medium transition-colors hover:text-primary ${activeSection === item ? 'text-primary' : 'text-muted-foreground'
                    }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-secondary/5 to-accent/10"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="animate-fade-in mt-14 ">

            <div className=" mt-32 w-56 h-56 mx-auto rounded-full bg-gradient-to-br from-blue-400 via-slate-300 to-green-600 p-1">
              <div className="w-full h-full rounded-full  flex items-center justify-center">
                {/* <User className="w-16 h-16 text-primary bg-red-700" /> */}
                <img className='rounded-full w-full h-full' src="/src/images/WhatsApp Image 2025-07-21 at 11.42.09_35712b3a.jpg" alt="" />
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold font-display mb-4 animate-bounce mt-4 ">
              <span className="text-gradient">Usman Ali</span>
            </h1>
            <h2 className="text-2xl md:text-3xl text-muted-foreground mb-4">
              Web Developer & ReactJS Specialist
            </h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
              Passionate web developer with 2 years of experience crafting beautiful,
              responsive websites using modern technologies like ReactJS and Tailwind CSS.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {/* Social Links */}
              <div className="flex items-center justify-center gap-6 mb-16 animate-slide-up [animation-delay:0.8s]">
                <a
                  href="https://github.com/usmanali330"
                  className="p-3 rounded-full border border-border hover:border-primary transition-all duration-300 hover:shadow-glow-primary group"
                >
                  <Github className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
                <a href="https://www.linkedin.com/in/usman-ali-655600344/"
                  className="p-3 rounded-full border border-border hover:border-primary transition-all duration-300 hover:shadow-glow-primary group"
                >
                  <Linkedin className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
                <a
                  href="https://mail.google.com/mail/u/0/#inbox"
                  className="p-3 rounded-full border border-border hover:border-primary transition-all duration-300 hover:shadow-glow-primary group"
                >
                  <Mail className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                </a>
               <a href="https://www.facebook.com/profile.php?id=61579325485866" className="p-3 rounded-full border border-border hover:border-primary transition-all duration-300 hover:shadow-glow-primary group">
                <img  src="/src/images/images (1).png" alt="" className="w-6 h-6 text-muted-foreground bg-black rounded-full group-hover:text-primary transition-colors text-white" />
               </a>

              </div>
            </div>
          </div>
        </div>
        {/* <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce bg-slate-200">
          <ChevronDown className="w-6 h-6 text-primary" />
        </div> */}
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gradient mb-4">About Me</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fade-in">
              <Card className="card-glow p-8">
                <h3 className="text-2xl font-bold mb-6 text-primary">Personal Information</h3>
                <div className="space-y-4">
                  <div className="flex items-center">
                    <User className="w-5 h-5 text-accent mr-3" />
                    <span className="text-muted-foreground mr-2">Name:</span>
                    <span>Usman Ali</span>
                  </div>
                  <div className="flex items-center">
                    <User className="w-5 h-5 text-accent mr-3" />
                    <span className="text-muted-foreground mr-2">Father:</span>
                    <span>Badshah Said</span>
                  </div>
                  <div className="flex items-center">
                    <Star className="w-5 h-5 text-accent mr-3" />
                    <span className="text-muted-foreground mr-2">Born:</span>
                    <span>March 11, 2006</span>
                  </div>
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 text-accent mr-3" />
                    <span className="text-muted-foreground mr-2">Location:</span>
                    <span>Charsadda, KPK, Pakistan</span>
                  </div>
                  <div className="flex items-center">
                    <Globe className="w-5 h-5 text-accent mr-3" />
                    <span className="text-muted-foreground mr-2">Languages:</span>
                    <span>English, Urdu, Pashto</span>
                  </div>
                </div>
              </Card>
            </div>

            <div className="animate-fade-in">
              <h3 className="text-2xl font-bold mb-6">My Journey:</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                I'm an 18-year-old web developer from Charsadda, Pakistan, with a passion for creating
                beautiful and functional websites. My journey began with learning the fundamentals of
                web development, and I've since specialized in modern technologies like ReactJS.
              </p>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                With 2 years of hands-on experience, I've developed expertise in HTML, CSS, JavaScript,
                Bootstrap, Tailwind CSS, and ReactJS. I believe in writing clean, maintainable code
                and creating user experiences that delight and engage.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My strong academic background, including religious studies, has taught me discipline
                and attention to detail - qualities that serve me well in development work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gradient mb-4">Technical Skills</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              Specialized in modern web development technologies with 2 years of practical experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="animate-pulse-glow">
              <Card className="card-glow p-8">
                <div className="flex items-center mb-6">
                  <Code className="w-8 h-8 text-primary mr-3" />
                  <h3 className="text-2xl font-bold">Programming Skills</h3>
                </div>
                <div className="space-y-6">
                  {skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="flex justify-between mb-3">
                        <span className="font-medium">{skill.name}</span>
                        <span className="text-primary font-semibold">{skill.level}%</span>
                      </div>
                      <div className="skill-bar">
                        <div
                          className="skill-progress"
                          style={{ width: `${skill.level}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}

                </div>
                <div className="mt-12 p-14 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl">
                  <h4 className="font-bold text-primary mb-0">Programming Skills</h4>
                  <p>
                    I am a skilled web developer with expertise in HTML, CSS, JavaScript, React.js, and Tailwind CSS. I build responsive and user-friendly websites that follow modern coding standards. I am always eager to learn new web technologies and improve my skills.
                  </p>
                </div>
              </Card>
            </div>

            <div className="animate-pulse-glow">
              <Card className="card-glow p-8">
                <h3 className="text-2xl font-bold mb-6">Technologies & Tools</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    'HTML5', 'CSS3', 'JavaScript', 'ReactJS',
                    'Tailwind CSS', 'Bootstrap', 'C++', 'Git', 'GitHub', 'VS Code',
                    'Responsive Design', 'Web APIs', 'ES6+', 'Component Libraries'
                  ].map((tech) => (
                    <Badge
                      key={tech}
                      variant="secondary"
                      className="p-3 text-center hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="mt-8 p-12 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl">
                  <h4 className="font-bold text-primary mb-3">Experience Highlights</h4>
                  <ul className="space-y-2 text-sm ">
                    <li>• 2+ years of web development experience</li>
                    <li>• Specialized in ReactJS ecosystem</li>
                    <li>• Modern CSS frameworks (Tailwind, Bootstrap)</li>
                    <li>• Responsive and mobile-first design</li>
                    <li>• Clean, maintainable code practices</li>
                  </ul>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 bg-muted/20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gradient mb-4">Education</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              {education.map((edu, index) => (
                <Card key={index} className="card-glow p-6 animate-fade-in hover:scale-105 transition-transform">
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{edu.icon}</div>
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                        <h3 className="text-xl font-bold text-primary">{edu.degree}</h3>
                        <Badge variant="outline" className="border-accent text-accent w-fit">
                          {edu.year}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-1">{edu.institution}</p>
                      <p className="text-sm">
                        <span className="text-muted-foreground">Marks: </span>
                        <span className="font-semibold text-secondary">{edu.marks}</span>
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

      </section>

      <section className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          {/* <!-- Section Heading --> */}

          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gradient mb-4"> Featured Project</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
          </div>
          <p className="text-gray-400 text-center mt-4 max-w-2xl mx-auto">
            A showcase of my recent work, demonstrating various skills and technologies. Each project represents a unique challenge and creative solution.
          </p>

          {/* <!-- Projects Grid --> */}
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {/* <!-- Project Card --> */}
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg animate-fade-in hover:scale-110 transition-transform">
              <img src="/src/images/Screenshot 2025-08-11 115728.png" alt="E-Commerce Platform" className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">K2X project</h3>
                  <span className="text-xs bg-purple-600 px-2 py-1 rounded-full">Featured</span>
                </div>
                <p className="text-gray-400 text-sm mt-3">
                  A full-featured K2X project with user authentication, payment processing, and an admin dashboard. Built with modern technologies for optimal performance.
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">React</span>
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">Node.js</span>
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">PostgreSQL</span>
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">Stripe</span>
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">Tailwind CSS</span>
                </div>
              </div>
            </div>

            {/* <!-- Project Card --> */}
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg animate-fade-in hover:scale-110 transition-transform">
              <img src="/src/images/Screenshot 2025-08-11 115907.png" alt="Task Management App" className="w-full h-48 object-cover" />
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">COLLAGE Project</h3>
                  <span className="text-xs bg-purple-600 px-2 py-1 rounded-full">Featured</span>
                </div>
                <p className="text-gray-400 text-sm mt-3">
A collaborative project management system built with real-time WebSocket updates, drag-and-drop UI components, and multi-user team collaboration workflows                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">Next.js</span>
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">TypeScript</span>
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">Prisma</span>
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">WebSocket</span>
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">Framer Motion</span>
                </div>
              </div>
            </div>

            {/* <!-- Project Card --> */}
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-lg animate-fade-in hover:scale-110 transition-transform">
              <img src="/src/images/Screenshot 2025-08-11 120451.png" alt="Social Media Dashboard" className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="text-lg font-semibold">KFC Project</h3>
                <p className="text-gray-400 text-sm mt-3">
KFC analytics dashboard built with interactive data visualizations, cron-based scheduling, and multi-platform performance tracking.                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">Vue.js</span>
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">Python</span>
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">MongoDB</span>
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">Chart.js</span>
                  <span className="bg-gray-700 px-2 py-1 rounded-md text-xs">Docker</span>
                </div>
              </div>
            </div>
          </div>

          {/* <!-- GitHub Button --> */}
          <div className="text-center mt-10">
            <a href="https://github.com/usmanali330" target="_blank" className="bg-transparent border border-purple-500 text-purple-400 px-6 py-2 rounded-lg hover:bg-purple-500 hover:text-white transition">
              View All Projects on GitHub
            </a>
          </div>
        </div>
      </section>









      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-6 ">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gradient mb-4">Get In Touch</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto"></div>
            <p className="text-muted-foreground mt-6 max-w-2xl mx-auto">
              Ready to bring your web projects to life? Let's connect and discuss how I can help.
            </p>
          </div>

          <div className="max-w-4xl mx-auto ">
            <div className="grid md:grid-cols-2 gap-12">
              <Card className="card-glow p-8 animate-fade-in">
                <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                <div className="space-y-6">
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Phone</p>
                      <p className="text-muted-foreground">0370-5040336</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                      <Mail className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Email</p>
                      <p className="text-muted-foreground">usmanalishah@gmail.com</p>
                    </div>
                  </div>

                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                      <MapPin className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium">Location</p>
                      <p className="text-muted-foreground">Sardheri, Charsadda, KPK</p>
                    </div>
                  </div>
                </div>
              </Card>

              <Card className="card-glow p-8 animate-slide-in-right">
                <div className="max-w-xl mx-auto bg-gray-900 text-white p-8 rounded-lg shadow-lg">
                  <form action="#" method="POST" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block mb-1 text-sm font-medium">Name</label>
                        <input type="text" placeholder="Your name" className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
                      </div>
                      <div>
                        <label className="block mb-1 text-sm font-medium">Email</label>
                        <input type="email" placeholder="your.email@example.com" className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
                      </div>
                    </div>

                    <div>
                      <label className="block mb-1 text-sm font-medium">Subject</label>
                      <input type="text" placeholder="What's this about?" className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500" />
                    </div>

                    <div>
                      <label className="block mb-1 text-sm font-medium">Message</label>
                      <textarea placeholder="Tell me about your project or just say hi!" className="w-full bg-gray-800 border border-gray-700 rounded px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"></textarea>
                    </div>

                    <a href="https://mail.google.com/mail/u/0/#inbox"
                      className="w-full bg-gradient-to-r from-green-500 to-green-400 hover:from-green-700 hover:to-green-900 text-white py-2 px-4 rounded-md flex items-center justify-center gap-2 transition-all duration-300">


                      <h4 className='text-2xl'>&#x2709;</h4> Send Message

                    </a>
                  </form>
                </div>

              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border border-gray-400">
        <div className="container mx-auto px-6 text-center">
          <p className="text-muted-foreground">
            © 2025 Usman Ali. Built with using ReactJS & Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;