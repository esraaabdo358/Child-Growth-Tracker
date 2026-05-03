import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Header from '../components/Header'; 
import Sidebar from '../components/Sidebar'; 
import AddBabyModal from '../components/AddBabyModal';
import { useAuth } from '../context/AuthContext';
import { FiPlus, FiTrash2, FiActivity, FiUser, FiAlertTriangle, FiCheckCircle, FiInfo } from 'react-icons/fi';
import { FaWeight, FaRulerVertical } from 'react-icons/fa';

const Dashboard = () => {
  const [babies, setBabies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const { user } = useAuth();
  const userEmail = user?.email;

  useEffect(() => {
    if (userEmail) {
      fetchBabies();
    }
  }, [userEmail]);

  const fetchBabies = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://localhost:5000/api/babies/${userEmail}`);
      setBabies(response.data);
    } catch (error) {
      console.error("Error fetching babies:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteBaby = async (id) => {
    if(window.confirm('هل أنت متأكد من حذف هذا الملف؟')) {
      try {
        await axios.delete(`http://localhost:5000/api/babies/${id}`);
        setBabies(prev => prev.filter(baby => baby._id !== id));
      } catch (error) {
        console.error("Error deleting baby:", error);
      }
    }
  };

  const getStatusIcon = (status) => {
    if(status === 'خطر') return <FiAlertTriangle className="text-red-500" />;
    if(status === 'يحتاج متابعة') return <FiInfo className="text-yellow-500" />;
    return <FiCheckCircle className="text-green-500" />;
  };

  const getStatusColor = (status) => {
    if(status === 'خطر') return 'bg-red-50 text-red-600 border-red-100';
    if(status === 'يحتاج متابعة') return 'bg-yellow-50 text-yellow-600 border-yellow-100';
    return 'bg-green-50 text-green-600 border-green-100';
  };

  return (
    <div dir="rtl" className="flex h-screen bg-[#f8f9fa] font-sans text-gray-800">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 md:p-10">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-center mb-10">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">لوحة التحكم</h1>
                <p className="text-gray-500 mt-2 text-sm">مرحباً بك، تابع نمو وتطور أطفالك من هنا</p>
              </div>
              <button onClick={() => setIsAddModalOpen(true)} className="bg-[#6063ee] hover:bg-[#5052d0] text-white px-6 py-3 rounded-2xl font-medium shadow-sm transition-all duration-300 flex items-center gap-2">
                <FiPlus className="text-xl" />
                <span>إضافة طفل</span>
              </button>
            </div>

            {loading ? (
              <div className="flex justify-center items-center h-64 w-full">
                <div className="w-16 h-16 border-4 border-indigo-100 border-t-[#6063ee] border-solid rounded-full animate-spin"></div>
              </div>
            ) : babies.length === 0 ? (
              <div className="flex flex-col items-center justify-center bg-white rounded-[2rem] p-12 shadow-sm border border-gray-100 mt-4 text-center">
                <div className="bg-indigo-50 w-28 h-28 rounded-[2rem] flex items-center justify-center mb-8 rotate-3">
                  <FiActivity className="text-5xl text-[#6063ee]" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">لا توجد ملفات تعريفية بعد</h2>
                <button onClick={() => setIsAddModalOpen(true)} className="bg-[#6063ee] text-white px-8 py-4 rounded-2xl font-bold shadow-lg shadow-indigo-200 mt-6 flex items-center gap-3">
                  <FiPlus className="text-2xl" /> إضافة طفلك الأول
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {babies.map((baby) => {
                  const m = baby.latestMeasurement || {};
                  // Reminders logic: check if last measurement is older than 30 days
                  const isOldMeasurement = m.date && (new Date() - new Date(m.date)) > 30 * 24 * 60 * 60 * 1000;

                  return (
                    <div key={baby._id} className="bg-white rounded-[2rem] p-6 shadow-sm hover:shadow-xl border border-gray-100 transition-all relative group flex flex-col h-full">
                      <button onClick={() => deleteBaby(baby._id)} className="absolute top-6 left-6 w-10 h-10 bg-red-50 text-red-400 hover:text-red-600 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                        <FiTrash2 />
                      </button>
                      
                      <div className="flex items-center gap-5 mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-indigo-50 flex items-center justify-center text-[#6063ee]">
                          <FiUser className="text-3xl" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900 mb-1">{baby.name}</h3>
                          <div className="flex gap-2">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                              {baby.gender === 'male' ? 'ذكر' : 'أنثى'}
                            </span>
                            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(baby.healthStatus)}`}>
                              {getStatusIcon(baby.healthStatus)}
                              {baby.healthStatus}
                            </span>
                          </div>
                        </div>
                      </div>

                      {isOldMeasurement && (
                        <div className="mb-3 bg-orange-50 border border-orange-100 text-orange-700 px-3 py-2 rounded-xl text-[10px] flex items-center gap-2">
                          <FiAlertTriangle />
                          لم يتم تسجيل قياسات منذ شهر!
                        </div>
                      )}

                      {baby.vaccinations?.some(v => !v.isTaken) && (
                        <div className="mb-4 bg-blue-50 border border-blue-100 text-blue-700 px-3 py-2 rounded-xl text-[10px] flex items-center gap-2">
                          <FiInfo />
                          توجد تطعيمات مستحقة لم تؤخذ بعد.
                        </div>
                      )}

                      <div className="grid grid-cols-3 gap-3 mb-6 flex-grow">
                        <div className="bg-[#f8f9fa] rounded-2xl p-4 flex flex-col items-center justify-center text-center">
                          <span className="text-gray-400 text-xs mb-2 font-medium">العمر</span>
                          <div className="font-bold text-xl text-gray-800">{m.ageMonths || 0}</div>
                          <span className="text-gray-400 text-[10px] mt-1">شهر</span>
                        </div>
                        <div className="bg-[#f8f9fa] rounded-2xl p-4 flex flex-col items-center justify-center text-center">
                          <FaWeight className="text-[#6063ee] opacity-40 mb-2 text-lg" />
                          <div className="font-bold text-xl text-gray-800">{m.weight || '--'}</div>
                          <span className="text-gray-400 text-[10px] mt-1">كجم</span>
                        </div>
                        <div className="bg-[#f8f9fa] rounded-2xl p-4 flex flex-col items-center justify-center text-center">
                          <FaRulerVertical className="text-[#6063ee] opacity-40 mb-2 text-lg" />
                          <div className="font-bold text-xl text-gray-800">{m.height || '--'}</div>
                          <span className="text-gray-400 text-[10px] mt-1">سم</span>
                        </div>
                      </div>
                      
                      <div className="mt-auto pt-4 flex gap-2">
                        <Link to={`/baby/${baby._id}`} className="flex-1 bg-indigo-50/50 hover:bg-indigo-50 text-[#6063ee] font-semibold py-3 rounded-xl transition-colors flex items-center justify-center">
                          عرض التفاصيل
                        </Link>
                        <Link to={`/baby/${baby._id}/report`} className="flex-1 border border-gray-200 hover:bg-gray-50 text-gray-600 font-semibold py-3 rounded-xl transition-colors flex items-center justify-center text-sm">
                          التقرير الشامل
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </main>
      </div>
      
      <AddBabyModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAddSuccess={fetchBabies} 
      />
    </div>
  );
};

export default Dashboard;
