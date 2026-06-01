import { ArrowRight, MessageCircle, Star, Shield, Zap } from 'lucide-react';

const WHATSAPP_URL = `https://wa.me/5519995280952?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20um%20servi%C3%A7o%20de%20higieniza%C3%A7%C3%A3o!`;

export default function Hero() {
  const scrollToBooking = () => {
    document.getElementById('agendamento')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/Vini_e_leo.png"
          alt="Sofá limpo e moderno"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-blue-900/75 to-blue-800/40" />
      </div>

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white/10 animate-float"
            style={{
              width: `${Math.random() * 6 + 2}px`,
              height: `${Math.random() * 6 + 2}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${Math.random() * 4 + 4}s`,
            }}
          />
        ))}
        {/* Shimmer lines */}
        <div className="absolute top-1/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-300/20 to-transparent animate-shimmer" />
        <div className="absolute top-3/4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-300/20 to-transparent animate-shimmer" style={{ animationDelay: '1.5s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 px-4 py-2 rounded-full text-sm font-medium mb-8 animate-fade-in">
            <Star size={14} className="text-yellow-400 fill-yellow-400" />
            <span>Referência em Campinas e Região</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 animate-slide-up">
            Seu estofado com{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-300">
              aparência de novo.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-blue-100/90 leading-relaxed mb-10 max-w-xl animate-slide-up" style={{ animationDelay: '0.15s' }}>
            Higienização profunda que remove sujeiras, ácaros, bactérias e odores,
            devolvendo <strong className="text-white">conforto, saúde e bem-estar</strong> para sua família.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 mb-14 animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <button
              onClick={scrollToBooking}
              className="group flex items-center justify-center gap-3 bg-white text-blue-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-blue-50 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-900/30 hover:-translate-y-0.5"
            >
              Agendar Serviço
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-center gap-3 bg-green-500 hover:bg-green-400 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:shadow-2xl hover:shadow-green-900/30 hover:-translate-y-0.5"
            >
              <MessageCircle size={20} />
              Falar no WhatsApp
            </a>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap gap-6 animate-slide-up" style={{ animationDelay: '0.45s' }}>
            {[
              { icon: Shield, text: 'Produtos certificados' },
              { icon: Zap, text: 'Secagem rápida' },
              { icon: Star, text: '+500 clientes satisfeitos' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-white/80">
                <Icon size={16} className="text-cyan-300" />
                <span className="text-sm font-medium">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
        <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
        <div className="w-0.5 h-8 bg-gradient-to-b from-white/50 to-transparent" />
      </div>
    </section>
  );
}
