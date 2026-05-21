import { Provider } from 'react-redux';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { store } from './app/redux/store';
import HomePage from './pages/HomePage';
import AdminPage from './pages/AdminPage';
import LoginPage from './pages/LoginPage';

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
        
        {/* Кнопка быстрого перехода для удобства разработки */}
        <div className="fixed bottom-6 right-6 z-[9999] flex gap-3">
          <Link 
            to="/" 
            className="bg-white text-[#0055a4] border-2 border-[#0055a4] px-4 py-2 rounded-full text-[10px] font-black uppercase shadow-xl hover:bg-[#0055a4] hover:text-white transition-all"
          >
            Сайт
          </Link>
          <Link 
            to="/login" 
            className="bg-[#ff6600] text-white px-4 py-2 rounded-full text-[10px] font-black uppercase shadow-xl hover:bg-[#e65c00] transition-all"
          >
            Админка
          </Link>
        </div>
      </BrowserRouter>
    </Provider>
  );
}

export default App;
