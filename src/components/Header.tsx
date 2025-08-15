import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="bg-white shadow-sm fixed w-full top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="https://i.ibb.co/rKN8xQ85/logo.png" 
              alt="Gilmara Coutinho - Psicóloga"
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-8">
              <button
                onClick={() => scrollToSection('inicio')}
                className="text-gray-700 hover:text-accent transition-colors duration-300 font-poppins font-medium"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('sobre')}
                className="text-gray-700 hover:text-accent transition-colors duration-300 font-poppins font-medium"
              >
                Sobre Mim
              </button>
              <button
                onClick={() => scrollToSection('servicos')}
                className="text-gray-700 hover:text-accent transition-colors duration-300 font-poppins font-medium"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection('diferenciais')}
                className="text-gray-700 hover:text-accent transition-colors duration-300 font-poppins font-medium"
              >
                Diferenciais
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="text-gray-700 hover:text-accent transition-colors duration-300 font-poppins font-medium"
              >
                Contato
              </button>
              <a
                href="https://wa.me/message/QJWKRCJZT4LDH1"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-accent text-white px-6 py-2 rounded-full hover:bg-secondary transition-colors duration-300 font-poppins font-medium"
              >
                Agende sua sessão
              </a>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-accent"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t">
              <button
                onClick={() => scrollToSection('inicio')}
                className="block px-3 py-2 text-gray-700 hover:text-accent transition-colors duration-300 font-poppins"
              >
                Início
              </button>
              <button
                onClick={() => scrollToSection('sobre')}
                className="block px-3 py-2 text-gray-700 hover:text-accent transition-colors duration-300 font-poppins"
              >
                Sobre Mim
              </button>
              <button
                onClick={() => scrollToSection('servicos')}
                className="block px-3 py-2 text-gray-700 hover:text-accent transition-colors duration-300 font-poppins"
              >
                Serviços
              </button>
              <button
                onClick={() => scrollToSection('diferenciais')}
                className="block px-3 py-2 text-gray-700 hover:text-accent transition-colors duration-300 font-poppins"
              >
                Diferenciais
              </button>
              <button
                onClick={() => scrollToSection('contato')}
                className="block px-3 py-2 text-gray-700 hover:text-accent transition-colors duration-300 font-poppins"
              >
                Contato
              </button>
              <a
                href="https://wa.me/message/QJWKRCJZT4LDH1"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-accent text-white px-3 py-2 rounded-full hover:bg-secondary transition-colors duration-300 font-poppins font-medium mt-4"
              >
                Agende sua sessão
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;