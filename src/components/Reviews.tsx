import { Star, Quote } from 'lucide-react';
import { useState } from 'react';

const reviews = [
  {
    name: 'Ana Carolina Silva',
    neighborhood: 'Cambuí, Campinas',
    rating: 5,
    text: 'Fiquei impressionada com o resultado! Meu sofá estava com manchas antigas e um odor desagradável. Depois do serviço ficou como novo. Super recomendo a LV Clean!',
    avatar: 'AC',
    color: 'bg-blue-600',
  },
  {
    name: 'Roberto Mendes',
    neighborhood: 'Jardim Proença, Campinas',
    rating: 5,
    text: 'Excelente serviço! A equipe foi muito profissional, pontuais e o resultado superou as expectativas. Colchão completamente higienizado. Valeu muito o investimento.',
    avatar: 'RM',
    color: 'bg-cyan-600',
  },
  {
    name: 'Fernanda Costa',
    neighborhood: 'Barão Geraldo, Campinas',
    rating: 5,
    text: 'Tinha alergia constante e depois da higienização do colchão e sofá melhorou muito! Produto não tem cheiro forte e seca super rápido. Nota 10 para a LV Clean!',
    avatar: 'FC',
    color: 'bg-sky-600',
  },
  {
    name: 'Marcos Oliveira',
    neighborhood: 'Nova Campinas',
    rating: 5,
    text: 'Fiz a limpeza dos bancos do carro e ficou incrível! Manchas que achei que nunca sairiam sumiram completamente. Atendimento rápido e preço justo. Voltarei com certeza!',
    avatar: 'MO',
    color: 'bg-blue-700',
  },
  {
    name: 'Juliana Ferreira',
    neighborhood: 'Taquaral, Campinas',
    rating: 5,
    text: 'Contratei para limpar as poltronas do escritório. Resultado impecável! Cheiro fresco, aspecto limpo e entrega no prazo. A LV Clean é referência em qualidade.',
    avatar: 'JF',
    color: 'bg-teal-600',
  },
  {
    name: 'Paulo Ricardo',
    neighborhood: 'Sousas, Campinas',
    rating: 5,
    text: 'Meus filhos têm rinite e sempre sofriam. Após a higienização do colchão e sofá com a LV Clean, a frequência de crises reduziu bastante. Investimento que vale muito!',
    avatar: 'PR',
    color: 'bg-blue-500',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          className={i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}
        />
      ))}
    </div>
  );
}

export default function Reviews() {
  const [visible, setVisible] = useState(3);

  return (
    <section id="avaliacoes" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
            Depoimentos
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            O que Nossos Clientes Dizem
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Mais de 500 clientes satisfeitos em Campinas e região. Veja o que eles falam sobre nosso trabalho.
          </p>
          <div className="mt-5 flex justify-center">
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
          </div>

          {/* Overall rating */}
          <div className="mt-8 inline-flex items-center gap-4 bg-white rounded-2xl px-8 py-4 shadow-sm border border-gray-100">
            <div className="text-center">
              <p className="text-4xl font-bold text-gray-900">5.0</p>
              <StarRating rating={5} />
            </div>
            <div className="w-px h-12 bg-gray-200" />
            <div className="text-left">
              <p className="font-semibold text-gray-800">Avaliação excelente</p>
              <p className="text-sm text-gray-500">Baseado em 500+ avaliações</p>
            </div>
          </div>
        </div>

        {/* Reviews grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, visible).map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-3xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 border border-gray-100"
            >
              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 ${review.color} rounded-2xl flex items-center justify-center text-white font-bold text-sm flex-shrink-0`}>
                  {review.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-gray-900 text-sm truncate">{review.name}</p>
                  <p className="text-gray-400 text-xs mb-1.5">{review.neighborhood}</p>
                  <StarRating rating={review.rating} />
                </div>
                <Quote size={24} className="text-blue-100 flex-shrink-0" />
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{review.text}</p>
            </div>
          ))}
        </div>

        {visible < reviews.length && (
          <div className="text-center mt-10">
            <button
              onClick={() => setVisible(reviews.length)}
              className="bg-white border-2 border-blue-200 text-blue-600 px-8 py-3.5 rounded-2xl font-semibold hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all duration-300"
            >
              Ver mais avaliações
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
