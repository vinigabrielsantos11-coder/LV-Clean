import { Bug, Biohazard, Wind, Zap, Heart, Wrench, FlaskConical, Clock } from 'lucide-react';

const benefits = [
  {
    icon: Bug,
    title: 'Eliminação de Ácaros',
    description: 'Processo que elimina 99,9% dos ácaros que se acumulam nos tecidos e causam alergias.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Biohazard,
    title: 'Remoção de Bactérias',
    description: 'Desinfecção profunda que combate bactérias e agentes patogênicos nocivos à saúde.',
    color: 'bg-cyan-50 text-cyan-600',
  },
  {
    icon: Wind,
    title: 'Eliminação de Odores',
    description: 'Neutralização de odores desagradáveis, deixando seus estofados com cheiro fresco e agradável.',
    color: 'bg-sky-50 text-sky-600',
  },
  {
    icon: Zap,
    title: 'Secagem Rápida',
    description: 'Tecnologia de baixa umidade que garante secagem em poucas horas, sem inconvenientes.',
    color: 'bg-blue-50 text-blue-500',
  },
  {
    icon: Heart,
    title: 'Mais Saúde para a Família',
    description: 'Ambiente mais limpo reduz alergias, asma e rinite, protegendo crianças e idosos.',
    color: 'bg-rose-50 text-rose-500',
  },
  {
    icon: Wrench,
    title: 'Equipamentos Profissionais',
    description: 'Utilizamos equipamentos de última geração, garantindo eficiência e segurança no processo.',
    color: 'bg-slate-50 text-slate-600',
  },
  {
    icon: FlaskConical,
    title: 'Produtos de Alta Performance',
    description: 'Produtos biodegradáveis e certificados que limpam sem danificar o tecido ou o ambiente.',
    color: 'bg-emerald-50 text-emerald-600',
  },
  {
    icon: Clock,
    title: 'Atendimento Rápido',
    description: 'Agendamento ágil e pontualidade total. Respeitamos o seu tempo e a sua rotina.',
    color: 'bg-amber-50 text-amber-600',
  },
];

export default function Benefits() {
  return (
    <section id="beneficios" className="py-24 bg-gradient-to-br from-blue-950 to-blue-900 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-400/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-400/5 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-cyan-400 font-semibold text-sm tracking-widest uppercase mb-3">
            Por que escolher a LV Clean
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Benefícios que Fazem{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
              a Diferença
            </span>
          </h2>
          <p className="text-blue-200 text-lg max-w-2xl mx-auto">
            Cada detalhe do nosso processo foi desenvolvido para garantir o melhor resultado para você e sua família.
          </p>
          <div className="mt-5 flex justify-center">
            <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 rounded-full" />
          </div>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <div
                key={benefit.title}
                className="group bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-1"
              >
                <div className={`w-12 h-12 ${benefit.color} rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon size={22} />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{benefit.title}</h3>
                <p className="text-blue-200/80 text-sm leading-relaxed">{benefit.description}</p>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl p-6 sm:p-8">
            <div className="text-left">
              <p className="text-white font-bold text-xl mb-1">Pronto para transformar seus estofados?</p>
              <p className="text-blue-200 text-sm">Atendemos Campinas e toda a região com qualidade premium.</p>
            </div>
            <a
              href="https://wa.me/5519995280952?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20um%20servi%C3%A7o%20de%20higieniza%C3%A7%C3%A3o!"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-shrink-0 bg-white text-blue-700 px-7 py-3.5 rounded-2xl font-bold hover:bg-blue-50 transition-all hover:shadow-xl whitespace-nowrap"
            >
              Solicitar Orçamento
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
