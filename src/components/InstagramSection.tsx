import React from 'react';
import { Instagram, ArrowRight } from 'lucide-react';

const InstagramSection = () => {
  return (
    <section className="py-20" style={{ backgroundColor: '#3ba0b1' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 items-center">
          {/* Image */}
          <div className="flex justify-center lg:justify-start order-2 lg:order-1">
            <div>
              <img
                src="https://i.ibb.co/2wg76hg/Insta-oficial-agora-sim.png"
                alt="Instagram Gilmara Coutinho"
                className="w-80 h-auto object-cover rounded-3xl"
              />
            </div>
          </div>

          {/* Text Content */}
          <div className="text-center lg:text-left order-1 lg:order-2">
            <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-6">
              <Instagram className="w-6 h-6 text-white mr-3" />
              <span className="text-white font-poppins font-medium">Siga-me no Instagram</span>
            </div>
            
            <h2 className="text-4xl lg:text-5xl font-bold text-white font-poppins leading-tight mb-6">
              Conecte-se comigo
            </h2>
            
            <p className="text-xl text-white/90 font-poppins leading-relaxed mb-8 max-w-lg">
              Acompanhe meu trabalho, receba dicas de autocuidado e saiba mais sobre 
              meus métodos terapêuticos.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 items-center lg:items-start">
              <a
                href="https://www.instagram.com/gilmaracoutinhopsi/profilecard/?igsh=MXUwMHZzeDhpaGh6YQ=="
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center bg-white text-accent px-8 py-4 rounded-full hover:bg-gray-50 transition-all duration-300 font-poppins font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                @gilmaracoutinhopsi
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </a>
              
              <div className="flex items-center text-white/80 font-poppins">
                <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></div>
                <span className="text-sm">Conteúdo inspirador diário</span>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom decorative wave */}
        <div className="mt-16 flex justify-center">
          <div className="w-24 h-1 bg-white/30 rounded-full"></div>
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;