import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiLock, FiUser, FiArrowRight, FiShield, FiActivity, FiPieChart } from 'react-icons/fi';

const AuthPage = () => {
  const [mode, setMode] = useState('login');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [isMounted, setIsMounted] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload = mode === 'login'
        ? { email: formData.email, password: formData.password }
        : { name: formData.name, email: formData.email, password: formData.password };
      const res = await axios.post(`http://localhost:5000${endpoint}`, payload);
      login(res.data.user, res.data.token);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ في الاتصال');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div dir="rtl" className="min-h-screen relative overflow-hidden bg-[#0f172a] flex items-center justify-center font-sans">
      
      {/* Dynamic Animated Background */}
      <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
        {/* Glow Orbs */}
        <div className="absolute top-[-10%] right-[-5%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-blue-600/30 to-cyan-400/20 blur-[120px] animate-pulse" style={{ animationDuration: '8s' }}></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-gradient-to-tr from-indigo-600/20 to-purple-500/20 blur-[150px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }}></div>
        
        {/* Abstract Medical Grid */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+CjxwYXRoIGQ9Ik0wIDBoNDB2NDBIMHoiIGZpbGw9Im5vbmUiLz4KPHBhdGggZD0iTTAgMTBoNDBNMTAgMHY0MCIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz4KPC9zdmc+')] opacity-50"></div>
      </div>

      <div className={`relative z-10 w-full max-w-[1200px] flex flex-col lg:flex-row items-center gap-12 p-6 transition-all duration-1000 ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}>
        
        {/* ---------------- LEFT PANEL (Branding & Info) ---------------- */}
        <div className="flex-1 w-full flex flex-col justify-center items-center lg:items-start text-center lg:text-right">
          <div className="inline-flex items-center justify-center p-4 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl mb-8">
            <FiActivity className="text-4xl text-cyan-400" />
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-black text-white mb-6 tracking-tight leading-tight">
            Children <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Growth
            </span>
          </h1>
          
          <p className="text-lg text-slate-300 max-w-md mb-10 leading-relaxed font-medium">
            منصة طبية متطورة مصممة خصيصاً لمتابعة التطور الصحي والبدني لطفلك بدقة واحترافية عالية.
          </p>

          <div className="grid grid-cols-2 gap-4 w-full max-w-md">
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl flex items-start gap-4 hover:bg-white/10 transition-colors">
              <div className="bg-blue-500/20 p-3 rounded-xl text-blue-400">
                <FiPieChart className="text-xl" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm mb-1">تحليل دقيق</h3>
                <p className="text-slate-400 text-xs">رسوم بيانية متقدمة</p>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl flex items-start gap-4 hover:bg-white/10 transition-colors">
              <div className="bg-cyan-500/20 p-3 rounded-xl text-cyan-400">
                <FiShield className="text-xl" />
              </div>
              <div>
                <h3 className="text-white font-bold text-sm mb-1">أمان تام</h3>
                <p className="text-slate-400 text-xs">حماية للبيانات</p>
              </div>
            </div>
          </div>
        </div>

        {/* ---------------- RIGHT PANEL (Glassmorphism Form) ---------------- */}
        <div className="w-full max-w-md lg:max-w-[480px]">
          <div className="bg-white/10 backdrop-blur-2xl border border-white/20 p-8 md:p-10 rounded-[2.5rem] shadow-[0_8px_32px_0_rgba(31,38,135,0.37)] relative overflow-hidden">
            
            {/* Form Highlight Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-50"></div>

            <div className="flex bg-slate-800/50 p-1 rounded-2xl mb-8 backdrop-blur-md border border-white/5">
              <button
                onClick={() => { setMode('login'); setError(''); }}
                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${mode === 'login' ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
              >
                تسجيل الدخول
              </button>
              <button
                onClick={() => { setMode('register'); setError(''); }}
                className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all duration-300 ${mode === 'register' ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg' : 'text-slate-400 hover:text-white'}`}
              >
                حساب جديد
              </button>
            </div>

            <div className="mb-8">
              <h2 className="text-3xl font-bold text-white mb-2">
                {mode === 'login' ? 'مرحباً بعودتك 👋' : 'ابدأ رحلتك معنا ✨'}
              </h2>
              <p className="text-slate-400 text-sm">
                {mode === 'login' ? 'أدخل بياناتك للمتابعة' : 'سجل الآن لمتابعة نمو أطفالك'}
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-2xl flex items-center gap-3 text-red-200 text-sm font-medium animate-pulse">
                <FiShield className="text-red-400 text-lg shrink-0" />
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {mode === 'register' && (
                <div className="relative group">
                  <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-400 group-focus-within:text-cyan-400 transition-colors">
                    <FiUser className="text-lg" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="الاسم الكامل"
                    className="w-full bg-slate-900/40 border border-white/10 text-white placeholder-slate-500 rounded-2xl py-4 pr-12 pl-4 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition-all font-medium"
                  />
                </div>
              )}

              <div className="relative group">
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-400 group-focus-within:text-cyan-400 transition-colors">
                  <FiMail className="text-lg" />
                </div>
                <input
                  type="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="البريد الإلكتروني"
                  className="w-full bg-slate-900/40 border border-white/10 text-white placeholder-slate-500 rounded-2xl py-4 pr-12 pl-4 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition-all font-medium"
                  dir="ltr"
                />
              </div>

              <div className="relative group">
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none text-slate-400 group-focus-within:text-cyan-400 transition-colors">
                  <FiLock className="text-lg" />
                </div>
                <input
                  type="password"
                  name="password"
                  required
                  minLength={6}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="كلمة المرور"
                  className="w-full bg-slate-900/40 border border-white/10 text-white placeholder-slate-500 rounded-2xl py-4 pr-12 pl-4 focus:outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/50 transition-all font-medium"
                  dir="ltr"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full group relative flex items-center justify-center gap-3 py-4 mt-2 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-2xl font-bold text-lg shadow-[0_0_20px_rgba(6,182,212,0.4)] hover:shadow-[0_0_30px_rgba(6,182,212,0.6)] transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out"></div>
                {loading ? (
                  <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    <span>{mode === 'login' ? 'الدخول للوحة التحكم' : 'إنشاء الحساب الجديد'}</span>
                    <FiArrowRight className="text-xl -rotate-180 group-hover:-translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
            
          </div>
        </div>

      </div>
    </div>
  );
};

export default AuthPage;
