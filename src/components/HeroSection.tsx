import React from 'react';

const HeroSection = () => {
  return (
    <section id="inicio" className="bg-light min-h-screen flex items-center pt-20 md:pt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="pt-8 md:pt-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-1 lg:order-1">
            <h1 className="text-4xl lg:text-6xl font-bold text-accent font-poppins leading-tight mb-6">
              Acolher sua dor é honrar sua história. Curar é voltar para casa.
            </h1>
            <p className="text-lg text-gray-600 mb-8 font-poppins leading-relaxed">
              Bem-vindas ao meu espaço de cuidado e transformação. Aqui você encontrará 
              um ambiente seguro para sua jornada de autoconhecimento e cura.
            </p>
            <a
              href="https://wa.me/message/QJWKRCJZT4LDH1"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-accent text-white px-8 py-4 rounded-full hover:bg-secondary transition-all duration-300 font-poppins font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              Agende sua sessão
            </a>
          </div>

          {/* Hero Image */}
          <div className="order-2 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative max-w-md">
              <img
                src="https://i.ibb.co/KxQcp44C/imagem-sess-o-1-nova.png"
                alt="Gilmara Coutinho - Psicóloga"
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;