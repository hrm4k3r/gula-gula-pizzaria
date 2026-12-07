import React from 'react';
import { 
  MessageCircle, 
  ShoppingBag, 
  UtensilsCrossed, 
  MapPin, 
  Clock, 
  Flame, 
  ChevronRight,
  ExternalLink
} from 'lucide-react';

export default function App() {
  const whatsappUrl = "https://wa.me/5535999002022?text=Ol%C3%A1!%20Vim%20pelo%20Instagram%20e%20gostaria%20de%20fazer%20um%20pedido%20na%20Gula%20Gula%20Pizzaria%20%F0%9F%8D%95";

  const links = [
    {
      id: 'whatsapp',
      title: 'Pedir pelo WhatsApp',
      subtitle: 'Atendimento direto e rápido • Sem taxas',
      url: whatsappUrl,
      icon: MessageCircle,
      featured: true,
      badge: 'Mais Rápido',
      bgClass: 'bg-gradient-to-r from-[#25D366] to-[#128C7E] text-white shadow-lg shadow-emerald-950/50 border-emerald-400/30',
      iconBg: 'bg-white/20 text-white'
    },
    {
      id: 'anota-ai',
      title: 'Cardápio Digital (Anota Aí)',
      subtitle: 'Monte sua pizza e acompanhe o pedido online',
      url: 'https://pedido.anota.ai/loja/gula-gula-esfiharia',
      icon: UtensilsCrossed,
      featured: false,
      bgClass: 'bg-[#141414] hover:bg-[#1c1c1c] text-white border-[#F5C443]/30 hover:border-[#F5C443]',
      iconBg: 'bg-[#F5C443]/15 text-[#F5C443]'
    },
    {
      id: 'uairango',
      title: 'Pedir pelo UaiRango',
      subtitle: 'Peça pelo app de delivery da cidade',
      url: 'https://www.uairango.com/delivery/sao-lourenco-mg/gula-gula-pizzaria',
      icon: ShoppingBag,
      featured: false,
      bgClass: 'bg-[#141414] hover:bg-[#1c1c1c] text-white border-neutral-800 hover:border-[#D93829]',
      iconBg: 'bg-[#D93829]/15 text-[#D93829]'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white flex flex-col items-center justify-between px-4 py-10 relative overflow-hidden">
      {/* Brilho sutil de fundo nas cores da marca */}
      <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[340px] h-[340px] bg-[#F5C443]/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-60px] w-[260px] h-[260px] bg-[#D93829]/10 rounded-full blur-[100px] pointer-events-none" />

      <main className="w-full max-w-md flex flex-col items-center z-10">
        <div className="relative mb-5 group">
          <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#D99B26] via-[#F5C443] to-[#D93829] opacity-75 blur-sm group-hover:opacity-100 transition duration-500" />
          <div className="relative w-32 h-32 rounded-full overflow-hidden bg-black border-2 border-[#F5C443]/40 shadow-2xl">
            <img 
              src="/logo.png" 
              alt="Logo Gula Gula Pizzaria" 
              className="w-full h-full object-cover scale-105"
            />
          </div>
        </div>

        {/* Nome e Slogan */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-extrabold tracking-tight text-white flex items-center justify-center gap-2">
            Gula Gula Pizzaria
          </h1>
          <p className="text-neutral-300 text-sm mt-1.5 font-medium">
            Sabor que vicia desde a primeira mordida 🤤
          </p>
          
          {/* Tags de destaque */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-3.5 text-xs text-neutral-300">
            <span className="inline-flex items-center gap-1.5 bg-[#141414] border border-neutral-800 px-3 py-1 rounded-full">
              <Flame className="w-3.5 h-3.5 text-[#D93829]" />
              Forno sempre quente
            </span>
            <span className="inline-flex items-center gap-1.5 bg-[#141414] border border-neutral-800 px-3 py-1 rounded-full">
              <MapPin className="w-3.5 h-3.5 text-[#F5C443]" />
              São Lourenço, MG
            </span>
          </div>
        </div>

        {/* Lista de Botões de Pedido */}
        <div className="w-full space-y-3.5">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex items-center justify-between w-full p-4 rounded-2xl border transition-all duration-200 active:scale-[0.98] ${item.bgClass} ${
                  item.featured ? 'animate-pulse-subtle' : ''
                }`}
              >
                {item.badge && (
                  <span className="absolute -top-2.5 right-4 bg-[#F5C443] text-black text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow">
                    {item.badge}
                  </span>
                )}

                <div className="flex items-center gap-3.5">
                  <div className={`p-3 rounded-xl transition-transform duration-200 group-hover:scale-110 ${item.iconBg}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-left">
                    <h2 className="font-bold text-base leading-tight">
                      {item.title}
                    </h2>
                    <p className={`text-xs mt-0.5 ${item.featured ? 'text-white/90' : 'text-neutral-400'}`}>
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <ChevronRight className={`w-5 h-5 transition-transform duration-200 group-hover:translate-x-1 ${
                  item.featured ? 'text-white' : 'text-neutral-500 group-hover:text-[#F5C443]'
                }`} />
              </a>
            );
          })}
        </div>

        {/* Card de Informações (Horário e Localização) */}
        <div className="w-full mt-6 bg-[#141414]/90 border border-neutral-800/80 rounded-2xl p-4 text-xs text-neutral-300 space-y-2.5">
          <div className="flex items-center justify-between border-b border-neutral-800 pb-2.5">
            <span className="flex items-center gap-2 font-semibold text-[#F5C443]">
              <Clock className="w-4 h-4" />
              Horário de Funcionamento
            </span>
            {/* Edite o horário exato abaixo quando quiser */}
            <span className="text-neutral-200 font-medium">18h às 23h30</span>
          </div>
          <div className="flex items-center justify-between pt-0.5">
            <span className="flex items-center gap-2 font-semibold text-[#F5C443]">
              <MapPin className="w-4 h-4" />
              Atendimento
            </span>
            <span className="text-neutral-200">Delivery • São Lourenço/MG</span>
          </div>
        </div>
      </main>

      {/* Rodapé */}
      <footer className="mt-10 text-center z-10 flex flex-col items-center gap-3">
        <a
          href="https://instagram.com/gulagulapizzariasl"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-400 hover:text-[#F5C443] transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          @gulagulapizzariasl
        </a>
        <p className="text-[11px] text-neutral-600">
          © {new Date().getFullYear()} Gula Gula Pizzaria • Since 2025
        </p>
      </footer>
    </div>
  );
}