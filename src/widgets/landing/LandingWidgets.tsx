import React from 'react';
import { Wifi, Monitor, Shield, LayoutGrid, Settings } from 'lucide-react';
import { Button } from '../../shared/ui/Button';

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/90 backdrop-blur-md">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-[#ff6600] p-1.5 rounded-lg">
            <Wifi className="w-6 h-6 text-white" />
          </div>
          <div className="flex flex-col -space-y-1 text-left">
            <span className="text-2xl font-black text-[#0055a4] uppercase tracking-tighter">Уфанет</span>
            <span className="text-[10px] font-bold text-[#ff6600] uppercase tracking-widest text-left">Друзья всегда с тобой</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="hidden sm:flex border-[#0055a4] text-[#0055a4]">
            Личный кабинет
          </Button>
          <Button size="sm">Оплатить</Button>
        </div>
      </div>
    </header>
  );
};

export const Hero = ({ children }: { children: React.ReactNode }) => {
  return (
    <section className="relative py-16 overflow-hidden bg-white">
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 text-left">
            <div className="inline-flex items-center gap-2 bg-[#ff6600]/10 border border-[#ff6600]/20 px-4 py-1.5 rounded-full text-[#ff6600] text-sm font-bold">
               Акция: Месяц интернета за 0 ₽!
            </div>
            
            <h1 className="text-6xl md:text-7xl font-black text-[#0055a4] leading-[0.9] tracking-tighter">
              ТВОЙ ДОМ — <br/> <span className="text-[#ff6600]">ТВОИ ПРАВИЛА</span>
            </h1>
            
            <p className="text-xl text-slate-600 max-w-lg leading-relaxed font-medium">
              Подключай скоростной интернет до 1000 Мбит/с, умное ТВ и современное видеонаблюдение от Уфанета.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {[
                { icon: Monitor, label: 'Смарт ТВ' },
                { icon: Shield, label: 'Охрана' },
                { icon: LayoutGrid, label: 'Умный дом' },
                { icon: Settings, label: 'Сервис' },
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <item.icon className="w-8 h-8 text-[#0055a4]" />
                  <span className="text-[10px] font-bold uppercase text-slate-500">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="w-full max-w-lg mx-auto lg:ml-auto">
            {children}
          </div>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[700px] h-[700px] bg-[#ff6600]/5 rounded-full blur-3xl -z-0" />
      <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#0055a4]/5 rounded-full blur-3xl -z-0" />
    </section>
  );
};
