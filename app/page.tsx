import Image from 'next/image';
import { Mail, Phone, Code, ChevronRight } from 'lucide-react';

// --- 1. STATIC DATA ---
const PORTFOLIO_DATA = {
  name: "Clarence Maglinao",
  title: "Aspiring IT specialist",
  tagline: "“Innovating today, transforming tomorrow.”",
  about: "I’m an Information Technology student who is continuously learning and exploring the basics of programming, troubleshooting, and digital systems. I may not know everything yet, but I’m committed to improving step by step. With curiosity and a willingness to grow, I aim to build my skills and become a reliable part of future tech projects.",
  skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js"],
  contact: {
    phone: "0977 2835 075",
    email: "maglinaoclarence.2004@gmail.com",
  }
};

// Utility class for the primary accent color
const accentClass = "text-yellow-500";
const bgDarker = "bg-[#242424]"; // Card/Section background
const bgPrimary = "bg-[#191919]"; // Main body background
const borderStyle = "border-gray-700";

// --- 2. COMPONENTS (Sections) ---

// ===============================================
// Home/Hero Section
// ===============================================
const HomeSection: React.FC = () => (
  <section id="home" className={`py-20 md:py-32 border-b ${borderStyle} text-center`}>
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between space-y-10 md:space-y-0 md:space-x-16 px-4">
      
      {/* LEFT IMAGE (Moved here from the right) */}
      <div className="relative w-40 h-40 sm:w-56 sm:h-56 flex-shrink-0">
        <Image
          src="/download (1).jpg"
          alt={PORTFOLIO_DATA.name}
          fill
          style={{ objectFit: "cover" }}
          className="rounded-full border-4 border-yellow-500 shadow-2xl"
          priority
        />
      </div>

      {/* RIGHT TEXT AND BUTTONS (Moved here from the left) */}
      <div className="md:w-3/5 text-left">
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
          Hello, I&apos;m <span className={accentClass}>{PORTFOLIO_DATA.name}</span>
        </h1>
        <h2 className="text-xl sm:text-2xl font-light text-gray-400 mt-2">
          {PORTFOLIO_DATA.title}
        </h2>
        <p className="text-gray-300 mt-6 max-w-lg">
          {PORTFOLIO_DATA.tagline}
        </p>

        <div className="flex space-x-4 mt-8">
          <a href="#projects" className={`px-6 py-3 rounded-full text-white bg-yellow-600 border border-yellow-500 hover:bg-yellow-700 transition duration-300 font-semibold text-sm`}>
            VIEW WORK
          </a>
          <a href="/Clarence's Resumé.pdf" download className={`px-6 py-3 rounded-full border ${borderStyle} text-gray-300 hover:bg-gray-800 transition duration-300 font-semibold text-sm`}>
            View Resumé
          </a>
        </div>
      </div>
    </div>
  </section>
);

// ===============================================
// About Section
// ===============================================
const AboutSection: React.FC = () => (
  <section id="about" className={`py-20 border-b ${borderStyle} px-4`}>
    <div className="max-w-5xl mx-auto">
      <h2 className={`text-3xl font-bold mb-4 ${accentClass}`}>About Me</h2>
      <p className="text-gray-300 max-w-3xl leading-relaxed">
        {PORTFOLIO_DATA.about}
      </p>

      <div className="mt-12">
        <h3 className="text-xl font-semibold mb-6">Key Skills & Technologies</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {PORTFOLIO_DATA.skills.map((skill, index) => (
            <div key={index} className={`flex items-center space-x-3 p-3 rounded-lg ${bgDarker} shadow-md`}>
              <Code className={`h-4 w-4 ${accentClass}`} />
              <span className="text-sm font-medium text-gray-200">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

// ===============================================
// Projects Section
// ===============================================
const ProjectsSection: React.FC = () => (
  <section id="projects" className={`py-20 border-b ${borderStyle} px-4`}>
    <div className="max-w-5xl mx-auto">
      <p className={`text-sm tracking-widest ${accentClass} mb-2`}>PROJECTS</p>
      <h2 className="text-3xl font-bold mb-10">Featured</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* FCFS Project Card */}
        <div className={`${bgDarker} rounded-xl overflow-hidden shadow-2xl group cursor-pointer hover:shadow-yellow-500/10 transition duration-300`}>
          <div className="relative w-full h-60">
            <Image
              src="/fcfs.png"
              alt="FCFS Scheduler"
              fill
              style={{ objectFit: "contain" }}
              className="w-full h-auto object-contain p-10 bg-[#1e1e1e]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-100">FCFS Scheduler</h3>
            <p className="text-sm text-gray-400 mt-2">Interactive CPU Scheduling (First Come First Serve) built with Next.js + TypeScript + Tailwind CSS.</p>
            <a href="/projects/FCFS" target="_blank" rel="noopener noreferrer" className={`mt-4 inline-flex items-center text-sm font-medium ${accentClass} hover:text-white transition`}>
              Open App <ChevronRight className="h-4 w-4 ml-1" />
            </a>
          </div>
        </div>

        {/* E commerce shop Project Card */}
        <div className={`${bgDarker} rounded-xl overflow-hidden shadow-2xl group cursor-pointer hover:shadow-yellow-500/10 transition duration-300`}>
          <div className="relative w-full h-60">
            <Image
              src="/e-commerce.png"
              alt="E commerce shop"
              fill
              style={{ objectFit: "contain" }}
              className="w-full h-auto object-contain p-10 bg-[#1e1e1e]"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="p-6">
            <h3 className="text-xl font-semibold text-gray-100">E commerce shop</h3>
            <p className="text-sm text-gray-400 mt-2">Deployed storefront showcasing an e-commerce experience.</p>
            <a href="https://7-evelyn-gilt.vercel.app/" target="_blank" rel="noopener noreferrer" className={`mt-4 inline-flex items-center text-sm font-medium ${accentClass} hover:text-white transition`}>
              Visit Site <ChevronRight className="h-4 w-4 ml-1" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// ===============================================
// Contact Section
// ===============================================
const ContactSection: React.FC = () => (
  <section id="contact" className="py-20 px-4">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className={`text-3xl font-bold mb-4 ${accentClass}`}>Get In Touch</h2>
      <p className="text-gray-300 max-w-xl mx-auto mb-10">
        I am currently available for new freelance projects and full-time opportunities. Let&apos;s build something great.
      </p>

      <div className="flex flex-col sm:flex-row justify-center space-y-6 sm:space-y-0 sm:space-x-8">
        
        {/* Phone Contact */}
        <div className={`p-6 rounded-lg shadow-xl w-full sm:w-auto ${bgDarker}`}>
          <div className="flex items-center justify-center mb-3">
            <Phone className={`h-6 w-6 mr-3 ${accentClass}`} />
            <h3 className="text-lg font-semibold">Call / Message</h3>
          </div>
          <p className="text-gray-400 font-mono">{PORTFOLIO_DATA.contact.phone}</p>
        </div>

        {/* Email Contact */}
        <div className={`p-6 rounded-lg shadow-xl w-full sm:w-auto ${bgDarker}`}>
          <div className="flex items-center justify-center mb-3">
            <Mail className={`h-6 w-6 mr-3 ${accentClass}`} />
            <h3 className="text-lg font-semibold">Email / Inquiry</h3>
          </div>
          <p className="text-gray-400 font-mono">{PORTFOLIO_DATA.contact.email}</p>
        </div>
      </div>

      <a href={`mailto:${PORTFOLIO_DATA.contact.email}`} className="mt-12 inline-block text-sm bg-yellow-600 text-white px-8 py-3 rounded-full hover:bg-yellow-700 transition duration-300 font-semibold">
        SEND EMAIL DIRECTLY
      </a>
    </div>
  </section>
);


// --- 3. MAIN PAGE COMPONENT (Aggregation) ---
const PortfolioPage: React.FC = () => {
  return (
    <main className={`min-h-screen ${bgPrimary} text-gray-200 font-sans`}>
      <nav className={`sticky top-0 z-10 ${bgPrimary} bg-opacity-95 backdrop-blur-sm shadow-md`}>
        <div className="max-w-5xl mx-auto py-4 px-4 flex justify-between items-center">
          <span className={`text-xl font-bold ${accentClass}`}> M. Clarence</span>
          <div className="space-x-6 hidden sm:flex">
            {['Home', 'About', 'Projects', 'Contact'].map(item => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm font-medium text-gray-300 hover:text-yellow-400 transition"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <div className="container mx-auto">
        <HomeSection />
        <AboutSection />
        <ProjectsSection />
        <ContactSection />
      </div>

      <footer className={`py-6 text-center text-xs text-gray-500 border-t ${borderStyle} mt-10`}>
        Designed and Built with Next.js and Tailwind CSS. © {new Date().getFullYear()} Clarence Maglinao.
      </footer>
    </main>
  );
};

export default PortfolioPage; 