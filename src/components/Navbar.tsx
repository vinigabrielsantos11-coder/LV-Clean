import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const WHATSAPP_NUMBER = '5519995280952';
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20gostaria%20de%20agendar%20um%20servi%C3%A7o%20de%20higieniza%C3%A7%C3%A3o!`;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsOpen(false);
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-lg border-b border-blue-50' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center">
            <img
              src="/WhatsApp_Image_2026-05-22_at_05.41.57-removebg-preview.png"
              alt="LV Clean"
              className="h-14 w-auto"
            />
          </div>

          <div className="hidden md:flex items-center gap-8">
            {[
              { label: 'Serviços', id: 'servicos' },
              { label: 'Resultados', id: 'antes-depois' },
              { label: 'Benefícios', id: 'beneficios' },
              { label: 'Avaliações', id: 'avaliacoes' },
              { label: 'Agendar', id: 'agendamento' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`text-sm font-medium transition-colors duration-200 hover:text-blue-600 ${
                  scrolled ? 'text-gray-700' : 'text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:shadow-lg hover:shadow-blue-200"
            >
              <Phone size={15} />
              (19) 99528-0952
            </a>
          </div>

          <button
            className={`md:hidden transition-colors ${scrolled ? 'text-gray-700' : 'text-white'}`}
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-blue-50 shadow-xl">
          <div className="px-4 py-4 space-y-2">
            {[
              { label: 'Serviços', id: 'servicos' },
              { label: 'Resultados', id: 'antes-depois' },
              { label: 'Benefícios', id: 'beneficios' },
              { label: 'Avaliações', id: 'avaliacoes' },
              { label: 'Agendar', id: 'agendamento' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-xl font-medium transition-all"
              >
                {item.label}
              </button>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-4 py-3 rounded-xl font-semibold mt-2"
            >
              <Phone size={16} />
              Falar no WhatsApp
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
