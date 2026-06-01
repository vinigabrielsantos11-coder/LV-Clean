import { Instagram, MessageCircle, MapPin, Phone } from 'lucide-react';

const WHATSAPP_URL = `https://wa.me/5519995280952?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20um%20servi%C3%A7o%20de%20higieniza%C3%A7%C3%A3o!`;

export default function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-blue-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <img
              src="/WhatsApp_Image_2026-05-22_at_05.41.57-removebg-preview.png"
              alt="LV Clean"
              className="h-20 w-auto mb-4 brightness-[2] saturate-0"
            />
            <p className="text-blue-200 text-sm leading-relaxed max-w-xs mb-6">
              Higienização profissional de estofados em Campinas e região. Qualidade premium,
              equipamentos de última geração e total confiança no cuidado da sua casa.
            </p>
            <div className="flex gap-3">
              <a
                href="https://instagram.com/lvcleann"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-pink-500 rounded-xl flex items-center justify-center transition-all duration-200"
              >
                <Instagram size={18} />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/10 hover:bg-green-500 rounded-xl flex items-center justify-center transition-all duration-200"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm tracking-wide uppercase">Navegação</h4>
            <ul className="space-y-3">
              {[
                { label: 'Serviços', id: 'servicos' },
                { label: 'Antes e Depois', id: 'antes-depois' },
                { label: 'Benefícios', id: 'beneficios' },
                { label: 'Avaliações', id: 'avaliacoes' },
                { label: 'Agendar Serviço', id: 'agendamento' },
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="text-blue-200 hover:text-white text-sm transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-white mb-4 text-sm tracking-wide uppercase">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-200 hover:text-white text-sm transition-colors"
                >
                  (19) 99528-0952
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Instagram size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <a
                  href="https://instagram.com/lvcleann"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-200 hover:text-white text-sm transition-colors"
                >
                  @lvcleann
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-blue-200 text-sm">Campinas - SP e Região</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-blue-300 text-sm">
            © 2024 LV Clean. Todos os direitos reservados.
          </p>
          <p className="text-blue-400 text-xs italic">
            "Higienização que transforma, cuidado que se vê."
          </p>
        </div>
      </div>
    </footer>
  );
}
