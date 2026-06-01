import { Award, Users, MapPin, TrendingUp } from 'lucide-react';

const stats = [
  { icon: Users, value: '500+', label: 'Clientes Atendidos' },
  { icon: Award, value: '5 anos', label: 'De Experiência' },
  { icon: MapPin, value: 'Campinas', label: 'e Toda a Região' },
  { icon: TrendingUp, value: '99%', label: 'Satisfação dos Clientes' },
];

export default function Differentials() {
  return (
    <section className="py-16 bg-white border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center text-center group">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center mb-4 group-hover:bg-blue-100 transition-colors">
                <Icon size={26} className="text-blue-600" />
              </div>
              <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
              <p className="text-gray-500 text-sm font-medium">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
