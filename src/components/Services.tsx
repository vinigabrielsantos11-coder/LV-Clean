import { ArrowRight, Sofa, BedDouble, Car, Armchair, Grid2x2 } from 'lucide-react';

const WHATSAPP_BASE = `https://wa.me/5519995280952?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20para%20`;

const services = [
  {
    icon: Sofa,
    title: 'Limpeza de Sofás',
    description: 'Higienização profunda de sofás de todos os tamanhos e tecidos, removendo manchas, ácaros, bactérias e odores.',
    image: '/limpeza_sofa.png',
    whatsapp: WHATSAPP_BASE + 'limpeza%20de%20sof%C3%A1.',
  },
  {
    icon: BedDouble,
    title: 'Limpeza de Colchões',
    description: 'Eliminação de ácaros, fungos e bactérias do seu colchão para noites mais saudáveis e reconfortantes.',
    image: '/limpeza_colchao.jpg',
    whatsapp: WHATSAPP_BASE + 'limpeza%20de%20colch%C3%A3o.',
  },
  {
    icon: Car,
    title: 'Limpeza Automotiva',
    description: 'Higienização completa dos bancos e estofados do seu veículo, devolvendo aparência e aroma originais.',
    image: '/limpeza_carro.png',
    whatsapp: WHATSAPP_BASE + 'limpeza%20automotiva.',
  },
  {
    icon: Armchair,
    title: 'Limpeza de Poltronas',
    description: 'Revitalização completa de poltronas residenciais e comerciais, com tratamento especial para cada tipo de tecido.',
    image: '/limpeza_poltrona.png',
    whatsapp: WHATSAPP_BASE + 'limpeza%20de%20poltrona.',
  },
  {
    icon: Grid2x2,
    title: 'Cadeiras e Puffs',
    description: 'Higienização de cadeiras de jantar, home office, puffs e demais estofados para ambientes limpos e elegantes.',
    image: '/limpeza_cadeira.png',
    whatsapp: WHATSAPP_BASE + 'limpeza%20de%20cadeiras%20e%20puffs.',
  },
];

export default function Services() {
  return (
    <section id="servicos" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
            O que fazemos
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Nossos Serviços
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Soluções completas de higienização para devolver vida e beleza aos seus estofados.
          </p>
          <div className="mt-5 flex justify-center">
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
          </div>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-400 hover:-translate-y-2 border border-gray-100"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <div className="w-11 h-11 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
                      <Icon size={22} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{service.description}</p>
                  <a
                    href={service.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/btn inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:text-blue-700 transition-colors"
                  >
                    Solicitar Orçamento
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
