import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setMobileMenuOpen(false);
  };

  const navItems = [
    { label: 'The Institute', sectionId: 'hero' },
    { label: 'Our Approach', sectionId: 'methodology' },
    { label: 'Ecosystem', sectionId: 'discover' },
    { label: 'Insights', sectionId: 'insight' },
    { label: 'Contact Us', sectionId: 'vision' },
  ];

  return (
    <header 
      className="
        h-16 md:h-20 lg:h-29 
        flex items-center justify-between 
        border-b border-[#FFFFFF29]
        relative
      "
    >

      {/* Logo */}
      <div 
        className="flex items-center gap-2 md:gap-3 cursor-pointer"
        onClick={() => scrollToSection('hero')}
      >
        <h1 className="text-lg md:text-xl tracking-wide font-semibold">
          I.T.L
        </h1>
        <span className="hidden sm:block text-xs md:text-sm text-white/70">
          Institute for Trusted Leadership
        </span>
      </div>

      {/* Desktop Nav */}
      <nav className="hidden md:flex gap-4 lg:gap-8 text-xs lg:text-sm">
        {navItems.map((item, index) => (
          <button
            key={item.sectionId}
            onClick={() => scrollToSection(item.sectionId)}
            className={`
              ${index === 0 ? 'text-white font-medium' : 'text-white/50 hover:text-white'}
              transition duration-300 
              bg-transparent border-none cursor-pointer
            `}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        className="md:hidden text-white p-2 z-50"
        aria-label="Toggle menu"
      >
        {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div 
          className="
            fixed inset-0 top-16 
            bg-black/95 backdrop-blur-lg 
            md:hidden z-40
            animate-fadeIn
          "
        >
          <nav className="flex flex-col p-6 gap-2">
            {navItems.map((item, index) => (
              <button
                key={item.sectionId}
                onClick={() => scrollToSection(item.sectionId)}
                className={`
                  ${index === 0 ? 'text-white font-medium' : 'text-white/70'}
                  hover:text-white 
                  transition duration-300 
                  text-left py-4 text-lg
                  bg-transparent border-none cursor-pointer
                  border-b border-white/10
                `}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}

    </header>
  );
};

export default Header;