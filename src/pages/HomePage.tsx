import { useState } from 'react';
import { CheckCircle2, Wifi, Zap, Tv, ShieldCheck } from 'lucide-react';
import { Header, Hero } from '../widgets/landing/LandingWidgets';
import { SubmitRequestForm } from '../features/submit-request/ui/SubmitRequestForm';
import { Button } from '../shared/ui/Button';

const HomePage = () => {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero>
          {!isSuccess ? (
            <SubmitRequestForm onSuccess={() => setIsSuccess(true)} />
          ) : (
            <div className="bg-white p-12 rounded-[40px] shadow-2xl border border-slate-100 text-center animate-in fade-in zoom-in duration-500">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-12 h-12 text-green-600" />
              </div>
              <h3 className="text-3xl font-black text-[#0055a4] mb-2 uppercase tracking-tighter">Заявка принята!</h3>
              <p className="text-slate-600 font-medium leading-relaxed">Друзья уже спешат на помощь. <br/> Перезвоним вам в течение 15 минут.</p>
              <Button 
                variant="outline"
                onClick={() => setIsSuccess(false)}
                className="mt-8 uppercase tracking-widest text-xs font-black h-12 px-8"
              >
                Отправить еще одну
              </Button>
            </div>
          )}
        </Hero>

        {/* Тарифы Уфанета */}
        <section className="py-24 bg-white overflow-hidden">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-5xl font-black text-[#0055a4] mb-4 uppercase tracking-tighter">Выбери свой Уфанет</h2>
              <p className="text-slate-500 font-bold uppercase text-xs tracking-[0.2em]">Лучшие тарифы для тебя и твоих друзей</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: 'Поехали!', speed: '100', price: '450', icon: Zap, color: 'text-blue-500' },
                { name: 'Улётный', speed: '500', price: '690', icon: Wifi, color: 'text-[#ff6600]', popular: true },
                { name: 'Космос', speed: '1000', price: '990', icon: ShieldCheck, color: 'text-indigo-600' },
              ].map((plan, i) => (
                <div key={i} className={`relative p-10 rounded-[48px] border-2 transition-all duration-500 ${plan.popular ? 'border-[#ff6600] shadow-2xl scale-105 z-10 bg-white' : 'border-slate-100 hover:border-blue-100 bg-slate-50'}`}>
                  {plan.popular && <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ff6600] text-white px-6 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Популярный выбор</span>}
                  <plan.icon className={`w-12 h-12 mb-6 ${plan.color}`} />
                  <h4 className="text-3xl font-black text-[#0055a4] mb-2 uppercase tracking-tighter">{plan.name}</h4>
                  <div className="text-5xl font-black text-slate-900 mb-6">{plan.speed} <span className="text-lg text-slate-400 font-bold uppercase">Мбит/с</span></div>
                  <div className="text-slate-600 font-medium mb-8 leading-relaxed">Интернет + ТВ (180 каналов) + Умный дом (Базовый)</div>
                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-4xl font-black text-[#ff6600]">{plan.price}</span>
                    <span className="text-slate-400 font-bold">₽/мес</span>
                  </div>
                  <Button className="w-full h-14 rounded-3xl font-black uppercase tracking-widest text-xs" variant={plan.popular ? 'primary' : 'secondary'}>Хочу этот тариф</Button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Футер */}
        <footer className="bg-[#0055a4] text-white py-20">
          <div className="container mx-auto px-4 grid md:grid-cols-4 gap-12 text-left">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="bg-white p-1.5 rounded-xl"><Wifi className="w-6 h-6 text-[#0055a4]" /></div>
                <span className="text-3xl font-black tracking-tighter uppercase">УФАНЕТ</span>
              </div>
              <p className="text-blue-100/60 max-w-sm text-sm font-medium leading-relaxed italic">«Друзья всегда с тобой» — это не просто слоган, это наша философия. Мы работаем, чтобы вы были на связи с близкими.</p>
            </div>
            <div className="flex flex-col gap-5">
              <h5 className="font-black uppercase tracking-widest text-xs text-blue-200">Услуги</h5>
              {['Интернет', 'ТВ', 'Видеонаблюдение', 'Умный дом'].map(item => <a key={item} href="#" className="text-blue-100/70 hover:text-white transition-colors font-bold uppercase text-[10px]">{item}</a>)}
            </div>
            <div className="flex flex-col gap-5">
              <h5 className="font-black uppercase tracking-widest text-xs text-blue-200">Поддержка</h5>
              <div className="text-4xl font-black leading-none">0938</div>
              <p className="text-[10px] font-bold text-blue-100/50 uppercase tracking-widest">Бесплатно с мобильного</p>
              <div className="flex gap-3 mt-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 cursor-pointer transition-all border border-white/10">VK</div>
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center hover:bg-white/20 cursor-pointer transition-all border border-white/10">TG</div>
              </div>
            </div>
          </div>
          <div className="container mx-auto px-4 mt-20 pt-8 border-t border-white/5 text-center">
            <p className="text-[10px] font-bold text-blue-100/30 uppercase tracking-[0.3em]">© 2026 АО «Уфанет». Друзья всегда с тобой!</p>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default HomePage;
