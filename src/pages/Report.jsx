import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';
import { FiPrinter, FiArrowRight } from 'react-icons/fi';

const Report = () => {
  const { id } = useParams();
  const [baby, setBaby] = useState(null);
  const [measurements, setMeasurements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [babyRes, measRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/babies/single/${id}`),
        axios.get(`http://localhost:5000/api/measurements/${id}`)
      ]);
      setBaby(babyRes.data);
      setMeasurements(measRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center p-10 font-bold text-xl text-gray-500">جاري تحميل التقرير...</div>;
  if (!baby) return <div className="text-center p-10 font-bold text-xl text-red-500">لم يتم العثور على الطفل</div>;

  const handlePrint = () => window.print();
  const latestM = measurements[measurements.length - 1];

  return (
    <div dir="rtl" className="min-h-screen bg-gray-100 p-8 font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex justify-between items-center print:hidden">
          <Link to="/" className="text-gray-500 hover:text-indigo-600 flex items-center gap-2 font-medium">
            <FiArrowRight /> عودة للوحة التحكم
          </Link>
          <button onClick={handlePrint} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold shadow-md transition-all">
            <FiPrinter /> طباعة التقرير
          </button>
        </div>

        {/* Paper Container */}
        <div className="bg-white rounded-2xl shadow-xl print:shadow-none p-10 print:p-0 border border-gray-200 text-gray-800">
          
          <div className="border-b-4 border-indigo-600 pb-6 mb-10 text-center">
            <h1 className="text-4xl font-extrabold text-gray-900 mb-3">تقرير النمو الشامل الموحد</h1>
            <p className="text-gray-500 font-medium">تاريخ إنشاء التقرير: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-10">
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
              <span className="text-gray-500 text-sm block mb-1 font-medium">اسم الطفل</span>
              <strong className="text-2xl text-gray-900">{baby.name}</strong>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
              <span className="text-gray-500 text-sm block mb-1 font-medium">النوع</span>
              <strong className="text-xl text-gray-900">{baby.gender === 'male' ? 'ذكر' : 'أنثى'}</strong>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
              <span className="text-gray-500 text-sm block mb-1 font-medium">تاريخ الميلاد</span>
              <strong className="text-xl text-gray-900">{new Date(baby.birthDate).toLocaleDateString()}</strong>
            </div>
            <div className="bg-gray-50 p-5 rounded-xl border border-gray-100">
              <span className="text-gray-500 text-sm block mb-1 font-medium">الحالة الصحية العامة</span>
              <strong className={`text-xl ${baby.healthStatus === 'خطر' ? 'text-red-600' : baby.healthStatus === 'يحتاج متابعة' ? 'text-yellow-600' : 'text-green-600'}`}>
                {baby.healthStatus}
              </strong>
            </div>
          </div>

          <h2 className="text-2xl font-bold mb-6 border-b-2 border-gray-100 pb-3 text-indigo-900">أحدث القياسات</h2>
          {latestM ? (
            <div className="grid grid-cols-4 gap-4 mb-10 text-center">
              <div className="border-2 border-gray-100 p-5 rounded-xl">
                <div className="text-gray-500 text-sm font-medium mb-2">العمر بالشهور</div>
                <div className="text-3xl font-extrabold text-[#6063ee]">{latestM.ageMonths}</div>
              </div>
              <div className="border-2 border-gray-100 p-5 rounded-xl">
                <div className="text-gray-500 text-sm font-medium mb-2">الوزن (كجم)</div>
                <div className="text-3xl font-extrabold text-[#6063ee]">{latestM.weight}</div>
              </div>
              <div className="border-2 border-gray-100 p-5 rounded-xl">
                <div className="text-gray-500 text-sm font-medium mb-2">الطول (سم)</div>
                <div className="text-3xl font-extrabold text-[#10b981]">{latestM.height}</div>
              </div>
              <div className="border-2 border-gray-100 p-5 rounded-xl">
                <div className="text-gray-500 text-sm font-medium mb-2">مؤشر الكتلة (BMI)</div>
                <div className="text-3xl font-extrabold text-gray-800">{latestM.bmi}</div>
              </div>
            </div>
          ) : (
            <p className="mb-10 text-gray-500 text-lg font-medium">لا توجد قياسات مسجلة.</p>
          )}

          {latestM && latestM.notes && (
            <div className="mb-10 p-6 bg-indigo-50 border-l-4 border-indigo-600 rounded-r-xl text-indigo-900">
              <h3 className="font-extrabold text-lg mb-2">ملاحظات التقييم / نصائح التغذية:</h3>
              <p className="text-lg leading-relaxed">{latestM.notes}</p>
            </div>
          )}

          <h2 className="text-2xl font-bold mb-6 border-b-2 border-gray-100 pb-3 text-indigo-900">الرسومات البيانية لتطور النمو</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="h-72 border-2 border-gray-100 p-5 rounded-2xl bg-white">
              <h4 className="text-center text-md font-bold mb-4 text-gray-700">الوزن (كجم) مقابل العمر بالشهور</h4>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={measurements}>
                  <XAxis dataKey="ageMonths" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Line type="monotone" dataKey="weight" stroke="#6063ee" strokeWidth={3} dot={{r: 4}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div className="h-72 border-2 border-gray-100 p-5 rounded-2xl bg-white">
              <h4 className="text-center text-md font-bold mb-4 text-gray-700">الطول (سم) مقابل العمر بالشهور</h4>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={measurements}>
                  <XAxis dataKey="ageMonths" stroke="#888" />
                  <YAxis stroke="#888" />
                  <Line type="monotone" dataKey="height" stroke="#10b981" strokeWidth={3} dot={{r: 4}} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          <div className="text-center text-gray-400 text-sm mt-16 pt-6 border-t-2 border-gray-100 font-medium">
            تم استخراج هذا التقرير من منصة "نمو طفلي" لغرض المتابعة الطبية وتقييم طبيب الأطفال.
          </div>
        </div>
      </div>
    </div>
  );
};

export default Report;
