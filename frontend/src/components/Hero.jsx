import { useState } from 'react';
import {
  Github, Instagram, Twitter, Youtube, Download, Mail, Linkedin, Send, Briefcase
} from 'lucide-react';

function Hero() {
  const [isDownloading, setIsDownloading] = useState(false);
  const API_URL = 'https://portfolio-bkvz.onrender.com/api';

  const handleDownloadCV = async () => {
    try {
      setIsDownloading(true);
      const response = await fetch(`${API_URL}/cv/download`);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to download CV');
      }
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Error downloading CV:', error);
      alert(error.message || 'Failed to download CV. Please try again.');
    } finally {
      setIsDownloading(false);
    }
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  };

  const socialLinks = [
    { Icon: Github, href: 'https://github.com/tommsonn', label: 'GitHub', gradient: 'from-[#334155] to-[#0F172A]', hoverColor: 'hover:from-[#475569] hover:to-[#1E293B]' },
    { Icon: Instagram, href: 'https://instagram.com/tommsonn', label: 'Instagram', gradient: 'from-[#EC4899] via-[#EF4444] to-[#F59E0B]', hoverColor: 'hover:from-[#F472B6] hover:via-[#F87171] hover:to-[#FBBF24]' },
    { Icon: Youtube, href: 'https://www.youtube.com/channel/UCL-xQWVI8-yi4oz7iREI3zA', label: 'YouTube', gradient: 'from-[#DC2626] to-[#B91C1C]', hoverColor: 'hover:from-[#EF4444] hover:to-[#DC2626]' },
    { Icon: Send, href: 'https://t.me/tomm_son', label: 'Telegram', gradient: 'from-[#2DD4BF] to-[#0D9488]', hoverColor: 'hover:from-[#5EEAD4] hover:to-[#14B8A6]' }
  ];

  return (
    <section
      className="min-h-screen flex items-center py-24 pt-24 pb-16 relative overflow-hidden bg-gradient-to-b from-slate-50 to-white dark:from-[#0A1F2E] dark:to-[#061520] transition-colors duration-300"
      id="home"
    >
      {/* Background Decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-[#2DD4BF] rounded-full opacity-10 dark:opacity-10 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-[#0D9488] rounded-full opacity-10 dark:opacity-10 blur-3xl"></div>
      </div>

      <div className="max-w-[1280px] mx-auto px-8 grid grid-cols-1 md:grid-cols-2 gap-16 items-center w-full relative z-10">
        {/* Left Column */}
        <div className="space-y-8">
          {/* Social Links */}
          <div className="flex flex-wrap gap-3">
            {socialLinks.map(({ Icon, href, label, gradient, hoverColor }, index) => (
              <a key={index} href={href} target="_blank" rel="noopener noreferrer" className="group relative" aria-label={label}>
                <div className="absolute -inset-0.5 bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] rounded-xl blur opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className={`relative w-[50px] h-[50px] bg-gradient-to-r ${gradient} ${hoverColor} rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs bg-[#0F2533] text-[#E2E8F0] px-2 py-1 rounded whitespace-nowrap border border-[#1E3A4A]">
                  {label}
                </span>
              </a>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
            <span className="text-slate-900 dark:text-white">Hi, I'm </span>
            <span className="bg-gradient-to-r from-[#0D9488] to-[#14B8A6] dark:from-[#2DD4BF] dark:to-[#5EEAD4] bg-clip-text text-transparent">
              Thomas Tesema
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg leading-relaxed text-slate-600 dark:text-[#CBD5E1] max-w-[500px]">
            I'm a passionate Full-Stack Developer who loves building clean, scalable,
            and user-friendly web applications. I turn ideas into real-world digital
            solutions using modern technologies.
          </p>

          {/* Stats Section */}
          <div className="flex gap-8 pt-4">
            {[
              { value: '4+', label: 'Projects' },
              { value: '2+', label: 'Years Exp' },
              { value: '3+', label: 'Clients' }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold bg-gradient-to-r from-[#0D9488] to-[#14B8A6] dark:from-[#2DD4BF] dark:to-[#5EEAD4] bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500 dark:text-[#94A3B8]">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-6 flex-wrap">
            <button
              onClick={handleDownloadCV}
              disabled={isDownloading}
              className="group relative overflow-hidden rounded-[30px] bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] p-[2px] transition-all duration-300 hover:scale-105"
            >
              <div className="relative flex items-center gap-2 rounded-[30px] bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] px-8 py-4 text-base font-semibold text-[#061520] transition-all duration-300">
                <Download className={`w-5 h-5 ${isDownloading ? 'animate-pulse' : 'group-hover:animate-bounce'}`} />
                <span>{isDownloading ? 'Downloading...' : 'Download CV'}</span>
              </div>
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="group flex items-center gap-2 px-8 py-4 rounded-[30px] font-semibold text-base transition-all duration-300 hover:-translate-y-1 bg-transparent border-2 border-[#0D9488] dark:border-[#2DD4BF] text-[#0D9488] dark:text-[#2DD4BF] hover:bg-[#0D9488] dark:hover:bg-[#2DD4BF] hover:text-white dark:hover:text-[#061520]"
            >
              <Mail className="w-5 h-5 group-hover:animate-shake" />
              Contact Me
            </button>
          </div>
        </div>

        {/* Right Column - Profile Image */}
        <div className="relative flex justify-center items-center">
          {/* Experience Badge */}
          <div className="absolute bottom-[20%] left-[5%] z-10 animate-float-delayed">
            <div className="bg-white dark:bg-[#0F2533] rounded-2xl px-4 py-3 shadow-xl border border-slate-200 dark:border-[#1E3A4A]">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#0D9488] dark:text-[#2DD4BF]" />
                <div>
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">2+ Years</p>
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8]">Experience</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image Container */}
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-[#2DD4BF] to-[#0D9488] rounded-3xl blur-xl opacity-30 group-hover:opacity-50 transition-opacity duration-300"></div>
            <div className="relative w-[400px] h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <img src="/tom2.jpg" alt="Thomas Tesema" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061520]/60 via-transparent to-transparent"></div>
            </div>
          </div>

          {/* Decorative Dots */}
          <div className="absolute -bottom-10 -left-10 w-40 h-40 border-2 border-[#2DD4BF]/30 dark:border-[#2DD4BF]/20 rounded-full"></div>
          <div className="absolute -top-10 -right-10 w-20 h-20 border-2 border-[#0D9488]/30 dark:border-[#0D9488]/20 rounded-full"></div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-slate-400 dark:border-[#2DD4BF]/60 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-gradient-to-r from-[#2DD4BF] to-[#5EEAD4] rounded-full mt-2 animate-scroll"></div>
        </div>
      </div>
    </section>
  );
}

export default Hero;