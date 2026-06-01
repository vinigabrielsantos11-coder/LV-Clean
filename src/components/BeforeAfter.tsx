import { useState, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const comparisons = [
  {
    label: 'Sofá 2 Lugares',
    before: '/sofa_antes.png',
    after: '/sofa_depois.png',
  },
  {
    label: 'Colchão de Casal',
    before: '/colchao_antes.png',
    after: '/colchao_depois.png',
  },
  {
    label: 'Banco Automotivo',
    before: '/banco_antes.png',
    after: '/banco_depois.png',
  },
];

function SliderComparison({ before, after, label }: { before: string; after: string; label: string }) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPosition((x / rect.width) * 100);
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (isDragging.current) updatePosition(e.clientX);
  }, [updatePosition]);

  const onTouchMove = useCallback((e: React.TouchEvent) => {
    updatePosition(e.touches[0].clientX);
  }, [updatePosition]);

  return (
    <div className="rounded-3xl overflow-hidden shadow-2xl">
      <div
        ref={containerRef}
        className="relative h-80 sm:h-96 cursor-ew-resize select-none"
        onMouseDown={() => { isDragging.current = true; }}
        onMouseUp={() => { isDragging.current = false; }}
        onMouseLeave={() => { isDragging.current = false; }}
        onMouseMove={onMouseMove}
        onTouchMove={onTouchMove}
      >
        {/* After image (full) */}
        <img src={after} alt="Depois" className="absolute inset-0 w-full h-full object-cover" />

        {/* Before image (clipped) */}
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${position}%` }}>
          <img src={before} alt="Antes" className="absolute inset-0 w-full h-full object-cover" style={{ width: `${10000 / position}%`, maxWidth: 'none' }} />
        </div>

        {/* Divider */}
        <div className="absolute top-0 bottom-0" style={{ left: `${position}%` }}>
          <div className="absolute inset-y-0 -translate-x-1/2 w-0.5 bg-white shadow-lg" />
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center">
            <div className="flex items-center">
              <ChevronLeft size={14} className="text-blue-600 -mr-1" />
              <ChevronRight size={14} className="text-blue-600" />
            </div>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
          ANTES
        </div>
        <div className="absolute top-4 right-4 bg-blue-600/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
          DEPOIS
        </div>
      </div>

      <div className="bg-white px-6 py-4 flex items-center justify-between">
        <span className="font-semibold text-gray-800">{label}</span>
        <span className="text-sm text-blue-600 font-medium">Arraste para comparar</span>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  const [current, setCurrent] = useState(0);

  return (
    <section id="antes-depois" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
            Resultados reais
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Transformações Comprovadas
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Veja a diferença que a higienização profissional faz. Arraste o slider para comparar antes e depois.
          </p>
          <div className="mt-5 flex justify-center">
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
          </div>
        </div>

        {/* Slider */}
        <div className="max-w-3xl mx-auto">
          <SliderComparison
            before={comparisons[current].before}
            after={comparisons[current].after}
            label={comparisons[current].label}
          />

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setCurrent((c) => (c - 1 + comparisons.length) % comparisons.length)}
              className="w-11 h-11 rounded-full border-2 border-blue-200 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {comparisons.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${
                    i === current ? 'w-8 h-2.5 bg-blue-600' : 'w-2.5 h-2.5 bg-blue-200'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrent((c) => (c + 1) % comparisons.length)}
              className="w-11 h-11 rounded-full border-2 border-blue-200 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Category tabs */}
          <div className="flex justify-center gap-3 mt-6">
            {comparisons.map((c, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  i === current
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
