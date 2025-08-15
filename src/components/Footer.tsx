import React from 'react';
import { Instagram, MessageCircle } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Logo and Description */}
          <div className="space-y-4">
            <img 
              src="https://i.ibb.co/rKN8xQ85/logo.png" 
              alt="Gilmara Coutinho"
              className="h-16 w-auto"
            />
            <p className="text-gray-300 font-poppins">
              Psicóloga, gestalt-terapeuta e arteterapeuta. 
              Cuidado com base afrocentrada para sua jornada de transformação.
            </p>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-poppins mb-4">Contato</h3>
            <div className="space-y-2 text-gray-300 font-poppins">
              <p>Atendimento Online e Presencial</p>
              <p>Vitória - Espírito Santo</p>
              <p>Sítio Vale do Sol (Grupos)</p>
            </div>
          </div>

          {/* Social Media */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold font-poppins mb-4">Redes Sociais</h3>
            <div className="flex space-x-4">
              <a
                href="https://wa.me/message/QJWKRCJZT4LDH1"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-300"
              >
                <MessageCircle className="w-6 h-6" />
              </a>
              <a
                href="https://www.instagram.com/gilmaracoutinhopsi/profilecard/?igsh=MXUwMHZzeDhpaGh6YQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors duration-300"
              >
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-8 text-center">
          <p className="text-gray-300 font-poppins">
            © 2025 Gilmara Coutinho - Psicóloga. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;