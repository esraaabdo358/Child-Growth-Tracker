import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useAuth } from '../context/AuthContext';
import { FiFileText, FiChevronLeft, FiUser } from 'react-icons/fi';

const Reports = () => {
  const [babies, setBabies] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user?.email) {
      fetchBabies();
    }
  }, [user]);

  const fetchBabies = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/babies/${user.email}`);
      setBabies(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div dir="rtl" className="flex h-screen bg-[#f8f9fa] font-sans text-gray-800">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 md:p-10">
          <div className="max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-8 text-gray-900">سجل التقارير الشاملة</h1>
            
            {loading ? (
              <div className="flex justify-center py-12"><div className="animate-spin w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full"></div></div>
            ) : babies.length === 0 ? (
              <div className="bg-white p-12 rounded-[2rem] text-center border border-gray-100">
                <FiFileText className="text-6xl text-gray-200 mx-auto mb-4" />
                <p className="text-gray-500">لا توجد تقارير متاحة حالياً. أضف طفلاً أولاً.</p>
              </div>
            ) : (
              <div className="grid gap-4">
                {babies.map(baby => (
                  <Link 
                    key={baby._id} 
                    to={`/baby/${baby._id}/report`}
                    className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-all flex items-center justify-between group"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center text-[#6063ee]">
                        <FiUser className="text-2xl" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-gray-900 group-hover:text-[#6063ee] transition-colors">{baby.name}</h3>
                        <p className="text-sm text-gray-400">تاريخ الإضافة: {new Date(baby.createdAt).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-[#6063ee] font-bold">
                      عرض التقرير <FiChevronLeft />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Reports;
