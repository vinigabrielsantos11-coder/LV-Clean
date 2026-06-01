import { useState, useCallback } from 'react';
import { Check, ChevronRight, ChevronLeft, Calendar, Clock, Upload, CheckCircle, Sofa, BedDouble, Car, Armchair, Grid2x2, X } from 'lucide-react';

const WHATSAPP_NUMBER = '5519995280952';

const services = [
  { id: 'sofa', label: 'Sofá', icon: Sofa, color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { id: 'colchao', label: 'Colchão', icon: BedDouble, color: 'bg-cyan-50 border-cyan-200 text-cyan-700' },
  { id: 'automotivo', label: 'Banco Automotivo', icon: Car, color: 'bg-sky-50 border-sky-200 text-sky-700' },
  { id: 'poltrona', label: 'Poltrona', icon: Armchair, color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { id: 'puff', label: 'Puff', icon: Grid2x2, color: 'bg-teal-50 border-teal-200 text-teal-700' },
  { id: 'cadeira', label: 'Cadeira', icon: Grid2x2, color: 'bg-sky-50 border-sky-200 text-sky-700' },
];

const sizes: Record<string, string[]> = {
  sofa: ['2 lugares', '3 lugares', '4 lugares', 'L (chaise)', 'Sofá-cama'],
  colchao: ['Solteiro', 'Solteiro XL', 'Casal', 'Queen', 'King'],
  automotivo: ['Hatch/Sedan', 'SUV', 'Caminhonete', 'Van/Minivan'],
  poltrona: ['Poltrona simples', 'Poltrona reclinável', 'Poltrona massagem'],
  puff: ['Pequeno', 'Médio', 'Grande', 'Redondo'],
  cadeira: ['Cadeira simples', 'Cadeira com braço', 'Cadeira giratória', 'Conjunto (4 und)'],
};

const timeSlots = ['08:00', '09:00', '10:00', '11:00', '13:00', '14:00', '15:00', '16:00', '17:00'];

const generateDates = () => {
  const dates = [];
  const today = new Date();
  for (let i = 1; i <= 21; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    if (d.getDay() !== 0) dates.push(d);
  }
  return dates.slice(0, 14);
};

const availableDates = generateDates();

function formatDate(d: Date) {
  return d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' });
}

function formatDateISO(d: Date) {
  return d.toISOString().split('T')[0];
}

const steps = ['Serviço', 'Detalhes', 'Data e Hora', 'Seus Dados', 'Fotos', 'Confirmação'];

interface BookingState {
  service: string;
  size: string;
  quantity: number;
  notes_item: string;
  date: Date | null;
  time: string;
  name: string;
  phone: string;
  address: string;
  neighborhood: string;
  notes: string;
  images: File[];
}

export default function Booking() {
  const [step, setStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<BookingState>({
    service: '',
    size: '',
    quantity: 1,
    notes_item: '',
    date: null,
    time: '',
    name: '',
    phone: '',
    address: '',
    neighborhood: '',
    notes: '',
    images: [],
  });

  const update = (field: keyof BookingState, value: unknown) =>
    setData((prev) => ({ ...prev, [field]: value }));

  const canProceed = () => {
    if (step === 0) return !!data.service;
    if (step === 1) return !!data.size;
    if (step === 2) return !!data.date && !!data.time;
    if (step === 3) return !!data.name && !!data.phone && !!data.address;
    return true;
  };

  const handleImageChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files).slice(0, 5);
      update('images', files);
    }
  }, []);

  const buildWhatsAppMessage = () => {
    const serviceLabel = services.find((s) => s.id === data.service)?.label || data.service;
    const dateStr = data.date ? data.date.toLocaleDateString('pt-BR') : '';
    return encodeURIComponent(
      `*Novo Agendamento - LV Clean*\n\n` +
      `*Serviço:* ${serviceLabel}\n` +
      `*Tamanho:* ${data.size}\n` +
      `*Quantidade:* ${data.quantity}\n` +
      `*Data:* ${dateStr}\n` +
      `*Horário:* ${data.time}\n\n` +
      `*Cliente:* ${data.name}\n` +
      `*Telefone:* ${data.phone}\n` +
      `*Endereço:* ${data.address}, ${data.neighborhood}\n` +
      (data.notes ? `*Observações:* ${data.notes}\n` : '') +
      `\nAgendamento enviado pelo site LV Clean.`
    );
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      // Apenas montar a mensagem e abrir WhatsApp
      setSubmitted(true);
      setTimeout(() => {
        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage()}`, '_blank');
      }, 800);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <section id="agendamento" className="py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={48} className="text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-3">Agendamento Enviado!</h2>
          <p className="text-gray-500 text-lg mb-6">
            Seu pedido foi registrado. Você está sendo redirecionado para o WhatsApp para confirmação final.
          </p>
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage()}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-green-500 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-green-400 transition-all"
          >
            Abrir WhatsApp
          </a>
        </div>
      </section>
    );
  }

  return (
    <section id="agendamento" className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-blue-600 font-semibold text-sm tracking-widest uppercase mb-3">
            Agendamento Online
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Agende seu Serviço
          </h2>
          <p className="text-gray-500 text-lg">
            Processo simples e rápido. Em menos de 2 minutos você agenda sua higienização.
          </p>
          <div className="mt-5 flex justify-center">
            <div className="w-16 h-1 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" />
          </div>
        </div>

        {/* Progress steps */}
        <div className="mb-10">
          <div className="flex items-center justify-between relative">
            <div className="absolute left-0 right-0 top-5 h-0.5 bg-gray-200 -z-10" />
            <div
              className="absolute left-0 top-5 h-0.5 bg-blue-600 -z-10 transition-all duration-500"
              style={{ width: `${(step / (steps.length - 1)) * 100}%` }}
            />
            {steps.map((s, i) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold border-2 transition-all duration-300 ${
                  i < step ? 'bg-blue-600 border-blue-600 text-white' :
                  i === step ? 'bg-white border-blue-600 text-blue-600 shadow-lg shadow-blue-100' :
                  'bg-white border-gray-200 text-gray-400'
                }`}>
                  {i < step ? <Check size={16} /> : i + 1}
                </div>
                <span className={`text-xs font-medium hidden sm:block ${i === step ? 'text-blue-600' : 'text-gray-400'}`}>
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Step content */}
        <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-6 sm:p-8 min-h-[320px]">
          {/* Step 0: Service */}
          {step === 0 && (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Qual serviço você precisa?</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {services.map((svc) => {
                  const Icon = svc.icon;
                  return (
                    <button
                      key={svc.id}
                      onClick={() => { update('service', svc.id); update('size', ''); }}
                      className={`flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all duration-200 ${
                        data.service === svc.id
                          ? 'border-blue-600 bg-blue-50 shadow-lg shadow-blue-100'
                          : 'border-gray-200 bg-white hover:border-blue-200 hover:bg-blue-50/50'
                      }`}
                    >
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${svc.color} border`}>
                        <Icon size={22} />
                      </div>
                      <span className={`font-semibold text-sm ${data.service === svc.id ? 'text-blue-700' : 'text-gray-700'}`}>
                        {svc.label}
                      </span>
                      {data.service === svc.id && (
                        <div className="w-5 h-5 bg-blue-600 rounded-full flex items-center justify-center">
                          <Check size={12} className="text-white" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 1: Details */}
          {step === 1 && (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Detalhes do item</h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Tamanho / Tipo</label>
                  <div className="grid grid-cols-2 gap-2">
                    {(sizes[data.service] || []).map((s) => (
                      <button
                        key={s}
                        onClick={() => update('size', s)}
                        className={`py-2.5 px-4 rounded-xl border-2 text-sm font-medium transition-all ${
                          data.size === s
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-gray-200 text-gray-600 hover:border-blue-200'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Quantidade</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => update('quantity', Math.max(1, data.quantity - 1))}
                      className="w-10 h-10 rounded-xl border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:border-blue-400 transition-colors font-bold"
                    >
                      -
                    </button>
                    <span className="text-xl font-bold text-gray-800 w-8 text-center">{data.quantity}</span>
                    <button
                      onClick={() => update('quantity', Math.min(10, data.quantity + 1))}
                      className="w-10 h-10 rounded-xl border-2 border-gray-200 flex items-center justify-center text-gray-600 hover:border-blue-400 transition-colors font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Informações adicionais do item (opcional)</label>
                  <textarea
                    value={data.notes_item}
                    onChange={(e) => update('notes_item', e.target.value)}
                    placeholder="Ex: tecido suede, mancha de vinho, etc..."
                    rows={3}
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-700 text-sm focus:outline-none focus:border-blue-400 transition-colors resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Escolha a data e horário</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Calendar size={18} className="text-blue-600" />
                    <label className="text-sm font-semibold text-gray-700">Data disponível</label>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {availableDates.map((d) => (
                      <button
                        key={d.toISOString()}
                        onClick={() => update('date', d)}
                        className={`py-2.5 px-2 rounded-xl border-2 text-xs font-medium transition-all ${
                          data.date?.toDateString() === d.toDateString()
                            ? 'border-blue-600 bg-blue-50 text-blue-700'
                            : 'border-gray-200 text-gray-600 hover:border-blue-200'
                        }`}
                      >
                        {formatDate(d)}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Clock size={18} className="text-blue-600" />
                    <label className="text-sm font-semibold text-gray-700">Horário</label>
                  </div>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                    {timeSlots.map((t) => {
                      return (
                        <button
                          key={t}
                          onClick={() => update('time', t)}
                          className={`py-2.5 rounded-xl border-2 text-sm font-medium transition-all ${
                            data.time === t
                              ? 'border-blue-600 bg-blue-50 text-blue-700'
                              : 'border-gray-200 text-gray-600 hover:border-blue-200'
                          }`}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>
                  {data.date && (
                    <p className="text-xs text-gray-400 mt-2">
                      Escolha um horário disponível
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Client data */}
          {step === 3 && (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Seus dados</h3>
              <div className="space-y-4">
                {[
                  { label: 'Nome completo *', field: 'name' as const, placeholder: 'Seu nome', type: 'text' },
                  { label: 'Telefone / WhatsApp *', field: 'phone' as const, placeholder: '(19) 99999-9999', type: 'tel' },
                  { label: 'Endereço *', field: 'address' as const, placeholder: 'Rua, número', type: 'text' },
                  { label: 'Bairro', field: 'neighborhood' as const, placeholder: 'Seu bairro', type: 'text' },
                ].map(({ label, field, placeholder, type }) => (
                  <div key={field}>
                    <label className="block text-sm font-semibold text-gray-700 mb-1.5">{label}</label>
                    <input
                      type={type}
                      value={data[field] as string}
                      onChange={(e) => update(field, e.target.value)}
                      placeholder={placeholder}
                      className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-700 text-sm focus:outline-none focus:border-blue-400 transition-colors"
                    />
                  </div>
                ))}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1.5">Observações (opcional)</label>
                  <textarea
                    value={data.notes}
                    onChange={(e) => update('notes', e.target.value)}
                    placeholder="Alguma informação adicional?"
                    rows={3}
                    className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-gray-700 text-sm focus:outline-none focus:border-blue-400 transition-colors resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Photos */}
          {step === 4 && (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Envie fotos do estofado</h3>
              <p className="text-gray-500 text-sm mb-6">Opcional, mas ajuda a preparar o melhor orçamento. Máximo 5 fotos.</p>
              <label className="flex flex-col items-center justify-center w-full h-40 border-2 border-dashed border-blue-200 rounded-2xl cursor-pointer hover:bg-blue-50/50 transition-colors">
                <Upload size={32} className="text-blue-400 mb-2" />
                <span className="text-sm font-medium text-blue-600">Clique para selecionar fotos</span>
                <span className="text-xs text-gray-400 mt-1">JPG, PNG até 10MB cada</span>
                <input type="file" accept="image/*" multiple className="hidden" onChange={handleImageChange} />
              </label>
              {data.images.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-3">
                  {data.images.map((file, i) => (
                    <div key={i} className="relative">
                      <img
                        src={URL.createObjectURL(file)}
                        alt={`Foto ${i + 1}`}
                        className="w-20 h-20 object-cover rounded-xl border border-gray-200"
                      />
                      <button
                        onClick={() => update('images', data.images.filter((_, j) => j !== i))}
                        className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 5: Confirmation */}
          {step === 5 && (
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-6">Confirme seu agendamento</h3>
              <div className="bg-blue-50 rounded-2xl p-5 space-y-3 mb-6">
                {[
                  { label: 'Serviço', value: services.find((s) => s.id === data.service)?.label },
                  { label: 'Tamanho', value: data.size },
                  { label: 'Quantidade', value: data.quantity },
                  { label: 'Data', value: data.date?.toLocaleDateString('pt-BR') },
                  { label: 'Horário', value: data.time },
                  { label: 'Nome', value: data.name },
                  { label: 'Telefone', value: data.phone },
                  { label: 'Endereço', value: `${data.address}${data.neighborhood ? `, ${data.neighborhood}` : ''}` },
                ].map(({ label, value }) => value ? (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-gray-500 font-medium">{label}</span>
                    <span className="text-gray-800 font-semibold text-right max-w-[60%]">{String(value)}</span>
                  </div>
                ) : null)}
              </div>
              <p className="text-sm text-gray-500 text-center mb-4">
                Ao confirmar, seu agendamento será enviado para o WhatsApp da LV Clean para finalização.
              </p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-6">
          <button
            onClick={() => setStep((s) => s - 1)}
            disabled={step === 0}
            className="flex items-center gap-2 text-gray-500 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed font-medium px-4 py-2.5 rounded-xl hover:bg-gray-100 transition-all"
          >
            <ChevronLeft size={18} />
            Voltar
          </button>

          {step < steps.length - 1 ? (
            <button
              onClick={() => setStep((s) => s + 1)}
              disabled={!canProceed()}
              className="flex items-center gap-2 bg-blue-600 text-white px-7 py-3 rounded-xl font-semibold hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all hover:shadow-lg hover:shadow-blue-200"
            >
              Continuar
              <ChevronRight size={18} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="flex items-center gap-2 bg-green-500 text-white px-7 py-3 rounded-xl font-semibold hover:bg-green-600 disabled:opacity-60 transition-all hover:shadow-lg"
            >
              {loading ? 'Enviando...' : 'Confirmar e enviar no WhatsApp'}
              {!loading && <CheckCircle size={18} />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
