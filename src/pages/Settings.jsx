import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';
import { FiUser, FiBell, FiSave, FiAlertCircle, FiCheckCircle } from 'react-icons/fi';

const Settings = () => {
  const { user, login } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  
  // Profile State
  const [formData, setFormData] = useState({ name: user?.name || '', email: user?.email || '' });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // Notifications State
  const [babies, setBabies] = useState([]);
  const [loadingBabies, setLoadingBabies] = useState(false);

  useEffect(() => {
    if (activeTab === 'notifications') {
      fetchBabies();
    }
  }, [activeTab]);

  const fetchBabies = async () => {
    setLoadingBabies(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/babies/${user.email}`);
      setBabies(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingBabies(false);
    }
  };

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put('http://localhost:5000/api/auth/profile', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      // Update local context
      login(res.data.user, res.data.token);
      setMessage({ type: 'success', text: 'تم تحديث البيانات بنجاح' });
    } catch (err) {
      setMessage({ type: 'error', text: err.response?.data?.message || 'حدث خطأ' });
    } finally {
      setLoading(false);
    }
  };

  const calculateVaccineStatus = (baby) => {
    if (!baby.vaccinations || baby.vaccinations.length === 0) return [];
    
    const birth = new Date(baby.birthDate);
    const now = new Date();
    const ageMonths = Math.floor((now - birth) / (1000 * 60 * 60 * 24 * 30.44));
    
    let alerts = [];
    
    baby.vaccinations.forEach(vac => {
      if (!vac.isTaken) {
        if (ageMonths >= vac.expectedAgeMonths) {
          alerts.push({ name: vac.name, status: 'متأخر', expected: vac.expectedAgeMonths, color: 'text-red-600 bg-red-50 border-red-200' });
        } else if (ageMonths === vac.expectedAgeMonths - 1) {
          alerts.push({ name: vac.name, status: 'مستحق قريباً', expected: vac.expectedAgeMonths, color: 'text-orange-600 bg-orange-50 border-orange-200' });
        }
      }
    });
    
    return alerts;
  };

  return (
    <div dir="rtl" className="flex h-screen bg-[#f8f9fa] font-sans text-gray-800">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 md:p-10">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">إعدادات الحساب</h1>
            
            <div className="flex gap-4 mb-8">
              <button 
                onClick={() => setActiveTab('profile')}
                className={`flex-1 py-4 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all ${activeTab === 'profile' ? 'bg-[#6063ee] text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
              >
                <FiUser className="text-xl" /> المعلومات الشخصية
              </button>
              <button 
                onClick={() => setActiveTab('notifications')}
                className={`flex-1 py-4 font-bold rounded-2xl flex items-center justify-center gap-2 transition-all ${activeTab === 'notifications' ? 'bg-[#6063ee] text-white shadow-lg' : 'bg-white text-gray-500 hover:bg-gray-50'}`}
              >
                <FiBell className="text-xl" /> تنبيهات التطعيمات
              </button>
            </div>

            {activeTab === 'profile' && (
              <div className="bg-white rounded-[2rem] shadow-sm border border-gray-100 p-8">
                <div className="flex items-center gap-6 mb-8 border-b border-gray-100 pb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#6063ee] to-[#764ba2] rounded-3xl flex items-center justify-center text-white text-3xl font-bold">
                    {user?.name?.[0].toUpperCase()}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
                    <p className="text-gray-500">{user?.email}</p>
                  </div>
                </div>

                {message.text && (
                  <div className={`p-4 mb-6 rounded-2xl flex items-center gap-2 text-sm font-bold ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                    {message.type === 'success' ? <FiCheckCircle className="text-xl" /> : <FiAlertCircle className="text-xl" />}
                    {message.text}
                  </div>
                )}

                <form onSubmit={handleProfileUpdate} className="space-y-6">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">الاسم الكامل</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#6063ee] outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">البريد الإلكتروني</label>
                    <input 
                      type="email" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      dir="ltr"
                      className="w-full px-5 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-[#6063ee] outline-none text-right"
                    />
                  </div>
                  <button 
                    type="submit" 
                    disabled={loading}
                    className="flex items-center justify-center gap-2 w-full md:w-auto px-8 py-4 bg-[#6063ee] hover:bg-[#5052d0] text-white rounded-2xl font-bold transition-all disabled:opacity-50"
                  >
                    <FiSave /> {loading ? 'جاري الحفظ...' : 'حفظ التعديلات'}
                  </button>
                </form>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div className="space-y-6">
                {loadingBabies ? (
                  <div className="flex justify-center p-12">
                    <div className="w-10 h-10 border-4 border-[#6063ee] border-t-transparent rounded-full animate-spin"></div>
                  </div>
                ) : babies.length === 0 ? (
                  <div className="bg-white p-12 rounded-[2rem] text-center">
                    <p className="text-gray-500">لا يوجد أطفال مسجلين لعرض التنبيهات.</p>
                  </div>
                ) : (
                  babies.map(baby => {
                    const alerts = calculateVaccineStatus(baby);
                    return (
                      <div key={baby._id} className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
                        <h3 className="text-xl font-bold mb-4 text-gray-900 border-b border-gray-100 pb-4">{baby.name}</h3>
                        
                        {alerts.length === 0 ? (
                          <div className="p-4 bg-green-50 text-green-700 rounded-2xl flex items-center gap-2 font-medium">
                            <FiCheckCircle className="text-xl" /> جميع التطعيمات في موعدها، ممتاز!
                          </div>
                        ) : (
                          <div className="space-y-3">
                            {alerts.map((alert, idx) => (
                              <div key={idx} className={`p-4 rounded-xl border flex items-start sm:items-center justify-between flex-col sm:flex-row gap-2 ${alert.color}`}>
                                <div className="flex items-center gap-2 font-bold">
                                  <FiAlertCircle className="text-lg shrink-0" />
                                  <span>{alert.name}</span>
                                </div>
                                <div className="text-sm font-bold bg-white/50 px-3 py-1 rounded-lg">
                                  الحالة: {alert.status}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
};

export default Settings;
