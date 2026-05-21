import { useSelector, useDispatch } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { RootState } from '../app/redux/store';
import { updateStatus, deleteRequest } from '../entities/request/model/slice';
import { logout } from '../app/redux/authSlice';
import { Header } from '../widgets/landing/LandingWidgets';
import { Trash2, LogOut, BarChart3, Users, Clock, CheckCircle } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

const AdminPage = () => {
  const requests = useSelector((state: RootState) => state.request.requests);
  const isAuth = useSelector((state: RootState) => state.auth.isAuthenticated);
  const dispatch = useDispatch();

  if (!isAuth) return <Navigate to="/login" />;

  const stats = [
    { name: 'Новые', value: requests.filter(r => r.status === 'new').length, color: '#ff6600' },
    { name: 'В работе', value: requests.filter(r => r.status === 'processing').length, color: '#0055a4' },
    { name: 'Завершено', value: requests.filter(r => r.status === 'completed').length, color: '#10b981' },
  ];

  const serviceStats = [
    { name: 'Интернет', count: requests.filter(r => r.serviceType === 'internet').length },
    { name: 'ТВ', count: requests.filter(r => r.serviceType === 'tv').length },
    { name: 'Видео', count: requests.filter(r => r.serviceType === 'video').length },
    { name: 'Умный дом', count: requests.filter(r => r.serviceType === 'smart_home').length },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between mb-10 gap-4 text-left">
          <div>
            <h1 className="text-4xl font-black text-[#0055a4] uppercase tracking-tighter">Панель управления</h1>
            <p className="text-slate-500 font-bold uppercase text-xs tracking-widest mt-1">Система мониторинга заявок v2.0</p>
          </div>
          <button 
            onClick={() => dispatch(logout())}
            className="flex items-center gap-2 bg-white border-2 border-slate-200 px-6 py-2 rounded-full text-slate-600 font-black text-xs hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-all uppercase"
          >
            <LogOut className="w-4 h-4" /> Выйти
          </button>
        </div>

        {/* Статистика в карточках */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          {[
            { label: 'Всего', val: requests.length, icon: Users, bg: 'bg-white text-slate-900' },
            { label: 'Новые', val: stats[0].value, icon: Clock, bg: 'bg-orange-50 text-orange-600' },
            { label: 'В работе', val: stats[1].value, icon: BarChart3, bg: 'bg-blue-50 text-blue-600' },
            { label: 'Завершено', val: stats[2].value, icon: CheckCircle, bg: 'bg-green-50 text-green-600' },
          ].map((s, i) => (
            <div key={i} className={`${s.bg} p-6 rounded-[32px] shadow-sm border border-slate-100 flex items-center gap-4`}>
              <div className="p-3 bg-white rounded-2xl shadow-sm"><s.icon className="w-6 h-6" /></div>
              <div className="text-left">
                <div className="text-2xl font-black leading-none">{s.val}</div>
                <div className="text-[10px] font-black uppercase tracking-widest opacity-60">{s.label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Графики */}
        <div className="grid lg:grid-cols-2 gap-8 mb-10">
          <div className="bg-white p-8 rounded-[40px] shadow-xl border border-slate-100">
            <h3 className="text-xl font-black text-[#0055a4] mb-6 uppercase">Статусы заявок</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={stats} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {stats.map((entry, index) => <Cell key={index} fill={entry.color} />)}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="bg-white p-8 rounded-[40px] shadow-xl border border-slate-100">
            <h3 className="text-xl font-black text-[#0055a4] mb-6 uppercase">Популярность услуг</h3>
            <div className="h-[250px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={serviceStats}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 'bold'}} />
                  <Tooltip />
                  <Bar dataKey="count" fill="#0055a4" radius={[10, 10, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Таблица */}
        <div className="bg-white rounded-[40px] shadow-2xl border border-slate-200 overflow-hidden text-left">
          <table className="w-full">
            <thead className="bg-slate-50 border-b border-slate-100 text-[10px] uppercase text-slate-400 font-black">
              <tr>
                <th className="px-8 py-6">Клиент</th>
                <th className="px-8 py-6 text-left">Услуга</th>
                <th className="px-8 py-6">Статус</th>
                <th className="px-8 py-6 text-right">Действия</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {requests.map((req) => (
                <tr key={req.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-6">
                    <div className="font-bold text-slate-900">{req.fullName}</div>
                    <div className="text-sm text-[#ff6600]">{req.phone}</div>
                  </td>
                  <td className="px-8 py-6 font-bold text-[#0055a4] uppercase text-xs">{req.serviceType}</td>
                  <td className="px-8 py-6">
                    <select 
                      value={req.status}
                      onChange={(e) => dispatch(updateStatus({ id: req.id, status: e.target.value as any }))}
                      className="text-[10px] font-black uppercase px-4 py-2 rounded-full border-2 border-slate-100 outline-none cursor-pointer"
                    >
                      <option value="new">Новая</option>
                      <option value="processing">В работе</option>
                      <option value="completed">Подключено</option>
                    </select>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => dispatch(deleteRequest(req.id))}
                      className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-2xl transition-all"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default AdminPage;
