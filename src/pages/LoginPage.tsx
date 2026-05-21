import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, Navigate } from 'react-router-dom';
import { login } from '../app/redux/authSlice';
import { RootState } from '../app/redux/store';
import { Button } from '../shared/ui/Button';
import { Input } from '../shared/ui/Input';
import { Lock } from 'lucide-react';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuth = useSelector((state: RootState) => state.auth.isAuthenticated);

  if (isAuth) return <Navigate to="/admin" />;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'maks' && password === '12345') {
      dispatch(login(username));
      navigate('/admin');
    } else {
      setError('Неверный логин или пароль');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-[40px] shadow-2xl border border-slate-100">
        <div className="text-center">
          <div className="mx-auto h-16 w-16 bg-[#ff6600]/10 flex items-center justify-center rounded-2xl mb-4">
            <Lock className="h-8 w-8 text-[#ff6600]" />
          </div>
          <h2 className="text-3xl font-black text-[#0055a4] uppercase tracking-tighter">Вход в систему</h2>
          <p className="mt-2 text-sm text-slate-500 font-medium">Только для сотрудников АО «Уфанет»</p>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleLogin}>
          <div className="space-y-4 text-left">
            <Input label="Логин" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Введите логин" />
            <Input label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="•••••" />
          </div>

          {error && <p className="text-red-500 text-xs font-bold uppercase text-center">{error}</p>}

          <Button type="submit" className="w-full h-12 text-lg font-bold">ВОЙТИ</Button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
