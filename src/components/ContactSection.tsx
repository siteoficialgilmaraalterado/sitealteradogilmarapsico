import React from 'react';

const ContactSection = () => {
  return (
    <section id="contato" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-accent text-center font-poppins mb-16">
          Agende seu Atendimento
        </h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <p className="text-lg text-gray-600 font-poppins leading-relaxed mb-8">
              Sinta-se convidada(o) a iniciar sua jornada de cuidado e reconexão. 
              Aqui, você será recebida(o) com respeito, escuta e acolhimento.
            </p>
            <p className="text-gray-600 font-poppins mb-8">
              Preencha o formulário ou fale comigo pelo WhatsApp para agendar sua sessão 
              individual ou se inscrever em um grupo.
            </p>
            <div className="space-y-4">
              <a
                href="https://wa.me/message/QJWKRCJZT4LDH1"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full sm:w-auto text-center bg-accent text-white px-8 py-4 rounded-full hover:bg-secondary transition-colors duration-300 font-poppins font-semibold text-lg"
              >
                Agendar Psicoterapia
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative max-w-md">
              <img
                src="https://i.ibb.co/sdY4H138/Foto-7.png"
                alt="Agendar Atendimento"
                className="w-full h-auto object-cover rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;