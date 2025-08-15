import React from 'react';
import { MessageCircle, Users, Flower, Leaf, Crown } from 'lucide-react';

const ServicesSection = () => {
  return (
    <section id="servicos" className="py-20 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white text-center font-poppins mb-16">
          Meus Serviços
        </h2>

        {/* Individual Psychotherapy */}
        <div className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white rounded-2xl p-8 mb-12">
            <div>
              <div className="flex items-center mb-4">
                <MessageCircle className="w-8 h-8 text-primary mr-3" />
                <h3 className="text-2xl font-bold text-accent font-poppins">
                  Psicoterapia Individual
                </h3>
              </div>
              <p className="text-gray-600 font-poppins leading-relaxed mb-4">
                Atendimento psicológico com base na Gestalt-terapia, voltado para adultos que 
                buscam se conhecer, superar traumas, fortalecer a autoestima e viver com mais leveza.
              </p>
              <div className="mb-4">
                <p className="text-sm text-gray-500 font-poppins">
                  <strong>Modalidade:</strong> Atendimentos online ou presencial em Vitória/ES
                </p>
                <p className="text-sm text-gray-500 font-poppins">
                  <strong>Duração:</strong> Sessões de 50 minutos
                </p>
              </div>
              <a
                href="https://wa.me/message/QJWKRCJZT4LDH1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-accent text-white px-6 py-3 rounded-full hover:bg-secondary transition-colors duration-300 font-poppins font-medium"
              >
                Agende uma conversa inicial
              </a>
            </div>
            <div className="flex justify-center">
              <img
                src="https://i.ibb.co/1tR1NXtL/Foto-3.jpg"
                alt="Psicoterapia Individual"
                className="w-full max-w-sm h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>

        {/* Group Therapy */}
        <div>
          <div className="flex items-center justify-center mb-12">
            <Users className="w-8 h-8 text-white mr-3" />
            <h3 className="text-3xl font-bold text-white font-poppins">
              Grupos Terapêuticos
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Caminhos da Essência */}
            <div className="bg-white rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <Flower className="w-6 h-6 text-primary mr-2" />
                <h4 className="text-xl font-bold text-accent font-poppins">
                  Caminhos da Essência
                </h4>
              </div>
              <div className="mb-4">
                <img
                  src="https://i.ibb.co/MJF2hqD/Foto-4.jpg"
                  alt="Caminhos da Essência"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <p className="text-gray-600 font-poppins text-sm leading-relaxed mb-4">
                Grupo terapêutico com arteterapia para mulheres que desejam curar feridas emocionais, 
                fortalecer sua identidade e acessar sua essência. Inspirado no método Essência Ancestral.
              </p>
              <p className="text-sm text-gray-500 font-poppins mb-4">
                <strong>Frequência:</strong> Encontros quinzenais
              </p>
              <a
                href="https://instagram.com/jornadaterapeutic"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-secondary font-poppins font-medium text-sm"
              >
                @jornadaterapeutic
              </a>
            </div>

            {/* Jornada Ansiedade Zen */}
            <div className="bg-white rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <Leaf className="w-6 h-6 text-primary mr-2" />
                <h4 className="text-xl font-bold text-accent font-poppins">
                  Jornada Ansiedade Zen
                </h4>
              </div>
              <div className="mb-4">
                <img
                  src="https://i.ibb.co/r1VgtNS/Foto-5.jpg"
                  alt="Jornada Ansiedade Zen"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <p className="text-gray-600 font-poppins text-sm leading-relaxed mb-4">
                Práticas curtas e eficazes para lidar com a ansiedade no cotidiano. 
                Uma jornada de 08 semanas em grupo de mindfulness com encontros online.
              </p>
              <a
                href="https://instagram.com/ansiedadezen"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent hover:text-secondary font-poppins font-medium text-sm"
              >
                @ansiedadezen
              </a>
            </div>

            {/* Clã das Pretas */}
            <div className="bg-white rounded-2xl p-6 hover:transform hover:scale-105 transition-all duration-300">
              <div className="flex items-center mb-4">
                <Crown className="w-6 h-6 text-primary mr-2" />
                <h4 className="text-xl font-bold text-accent font-poppins">
                  Clã das Pretas
                </h4>
              </div>
              <div className="mb-4">
                <img
                  src="https://i.ibb.co/XfcXtwCJ/Foto-6.jpg"
                  alt="Clã das Pretas"
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
              <p className="text-gray-600 font-poppins text-sm leading-relaxed mb-4">
                Roda afrocentrada para mulheres negras. Um espaço de autocuidado, cura coletiva, 
                fortalecimento e reconexão com as raízes.
              </p>
              <p className="text-sm text-gray-500 font-poppins mb-4">
                <strong>Local:</strong> Vivências mensais presenciais no Sítio Vale do Sol
              </p>
            </div>
          </div>

          <div className="text-center mt-8">
            <a
              href="https://www.instagram.com/cla.das.pretas"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-primary px-8 py-3 rounded-full hover:bg-gray-100 transition-colors duration-300 font-poppins font-medium"
            >
              @cla.das.pretas
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;