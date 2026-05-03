import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import AddMeasurementModal from '../components/AddMeasurementModal';
import { FiArrowRight, FiCheckCircle, FiAlertTriangle, FiInfo, FiPlus } from 'react-icons/fi';

const BabyDetails = () => {
  const { id } = useParams();
  const [baby, setBaby] = useState(null);
  const [measurements, setMeasurements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isAddMeasureOpen, setIsAddMeasureOpen] = useState(false);

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [babyRes, measRes] = await Promise.all([
        axios.get(`http://localhost:5000/api/babies/single/${id}`),
        axios.get(`http://localhost:5000/api/measurements/${id}`)
      ]);
      setBaby(babyRes.data);
      setMeasurements(measRes.data);
    } catch (error) {
      console.error("Error fetching details:", error);
    } finally {
      setLoading(false);
    }
  };

  const toggleVaccination = async (index) => {
    const updatedVaccinations = [...baby.vaccinations];
    updatedVaccinations[index].isTaken = !updatedVaccinations[index].isTaken;
    if(updatedVaccinations[index].isTaken) {
        updatedVaccinations[index].dateTaken = new Date();
    }
    
    try {
      await axios.put(`http://localhost:5000/api/babies/${id}/vaccinations`, {
        vaccinations: updatedVaccinations
      });
      setBaby({ ...baby, vaccinations: updatedVaccinations });
    } catch(err) {
      console.error(err);
    }
  };

  if (loading) return <div className="flex justify-center items-center h-screen"><div className="animate-spin w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full"></div></div>;
  if (!baby) return <div>لم يتم العثور على الطفل</div>;

  const latestM = measurements.length > 0 ? measurements[measurements.length - 1] : null;

  return (
    <div dir="rtl" className="flex h-screen bg-[#f8f9fa] font-sans text-gray-800">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-x-hidden overflow-y-auto p-6 md:p-10">
          <div className="max-w-6xl mx-auto">
            <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-[#6063ee] mb-6 transition-colors font-medium">
              <FiArrowRight /> عودة للوحة التحكم
            </Link>

            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
               <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{baby.name}</h1>
                  <p className="text-gray-500">{latestM ? `العمر الحالي: ${latestM.ageMonths} شهر` : ''}</p>
               </div>
               <div className="flex gap-4 items-center">
                 <button 
                   onClick={() => setIsAddMeasureOpen(true)}
                   className="bg-[#6063ee] hover:bg-[#5052d0] text-white px-5 py-3 rounded-2xl font-bold shadow-sm transition-all duration-300 flex items-center gap-2"
                 >
                   <FiPlus className="text-xl" /> إضافة قياس
                 </button>
                 <div className={`px-6 py-3 rounded-2xl border font-bold flex items-center gap-2 ${
                    baby.healthStatus === 'خطر' ? 'bg-red-50 text-red-600 border-red-100' :
                    baby.healthStatus === 'يحتاج متابعة' ? 'bg-yellow-50 text-yellow-600 border-yellow-100' :
                    'bg-green-50 text-green-600 border-green-100'
                 }`}>
                    {baby.healthStatus === 'خطر' && <FiAlertTriangle className="text-xl" />}
                    {baby.healthStatus === 'يحتاج متابعة' && <FiInfo className="text-xl" />}
                    {baby.healthStatus === 'جيد' && <FiCheckCircle className="text-xl" />}
                    الحالة العامة: {baby.healthStatus}
                 </div>
               </div>
            </div>

            {/* Medical History Section */}
            <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 mb-8">
              <h3 className="text-xl font-bold mb-4 text-gray-800 flex items-center gap-2">
                <FiInfo className="text-[#6063ee]" /> التاريخ العائلي والطبي
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">طول الأب</p>
                  <p className="font-bold">{baby.fatherHeight ? `${baby.fatherHeight} سم` : 'غير مسجل'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">طول الأم</p>
                  <p className="font-bold">{baby.motherHeight ? `${baby.motherHeight} سم` : 'غير مسجل'}</p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">مؤشرات وراثية للطول</p>
                  <p className={`font-bold ${baby.geneticHeightIssues ? 'text-orange-500' : 'text-green-500'}`}>
                    {baby.geneticHeightIssues ? 'توجد مشكلة' : 'سليم'}
                  </p>
                </div>
                <div className="bg-gray-50 p-4 rounded-xl">
                  <p className="text-xs text-gray-500 mb-1">الغدة الدرقية / متلازمات</p>
                  <p className={`font-bold ${baby.thyroidIssues || baby.syndrome !== 'none' ? 'text-red-500' : 'text-green-500'}`}>
                    {baby.thyroidIssues ? 'مشكلة بالغدة ' : ''}
                    {baby.syndrome === 'down_syndrome' ? 'متلازمة داون ' : ''}
                    {!baby.thyroidIssues && baby.syndrome === 'none' ? 'سليم' : ''}
                  </p>
                </div>
              </div>
            </div>

            {latestM && latestM.notes && (
                <div className={`p-6 rounded-2xl mb-8 flex items-start gap-4 ${
                    latestM.status === 'طبيعي' ? 'bg-indigo-50 border border-indigo-100 text-indigo-800' : 'bg-red-50 border border-red-100 text-red-800'
                }`}>
                    <FiInfo className="text-2xl mt-1 shrink-0" />
                    <div>
                        <h3 className="font-bold mb-1">تقييم النمو (BMI: {latestM.bmi}) - {latestM.status}</h3>
                        <p className="leading-relaxed">{latestM.notes}</p>
                        
                        {/* New Advice Section */}
                        {latestM.advice && (
                          <div className="mt-4 pt-4 border-t border-indigo-200/50">
                            <h4 className="font-bold mb-2 text-indigo-900">نصائح وإرشادات التغذية:</h4>
                            <ul className="list-disc list-inside space-y-1">
                              {latestM.advice.split(' | ').map((adv, idx) => (
                                <li key={idx} className="text-sm">{adv}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              {/* Weight Chart */}
              <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold mb-6 text-gray-800">تطور الوزن (كجم)</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={measurements}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                      <XAxis dataKey="ageMonths" tickFormatter={(val) => `${val} ش`} stroke="#888" />
                      <YAxis stroke="#888" />
                      <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Line type="monotone" dataKey="weight" stroke="#6063ee" strokeWidth={4} dot={{r: 5, fill: '#6063ee', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 8}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Height Chart */}
              <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100">
                <h3 className="text-xl font-bold mb-6 text-gray-800">تطور الطول (سم)</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={measurements}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eee" />
                      <XAxis dataKey="ageMonths" tickFormatter={(val) => `${val} ش`} stroke="#888" />
                      <YAxis stroke="#888" />
                      <Tooltip contentStyle={{ borderRadius: '1rem', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                      <Line type="monotone" dataKey="height" stroke="#10b981" strokeWidth={4} dot={{r: 5, fill: '#10b981', strokeWidth: 2, stroke: '#fff'}} activeDot={{r: 8}} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Vaccinations */}
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 mb-8">
               <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
                 سجل التطعيمات
               </h3>
               <div className="space-y-4">
                 {baby.vaccinations?.map((vac, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-5 bg-gray-50 hover:bg-gray-100 transition-colors rounded-xl border border-gray-200">
                       <div className="mb-3 sm:mb-0">
                          <p className={`font-bold text-lg ${vac.isTaken ? 'text-gray-400 line-through' : 'text-gray-800'}`}>
                             {vac.name}
                          </p>
                          {vac.isTaken && vac.dateTaken && (
                             <p className="text-sm font-medium text-green-600 mt-1 flex items-center gap-1">
                               <FiCheckCircle /> تم التطعيم في: {new Date(vac.dateTaken).toLocaleDateString()}
                             </p>
                          )}
                       </div>
                       <button 
                         onClick={() => toggleVaccination(idx)}
                         className={`px-5 py-2.5 rounded-xl font-bold transition-all ${
                           vac.isTaken 
                           ? 'bg-gray-200 text-gray-600 hover:bg-gray-300' 
                           : 'bg-[#6063ee] text-white hover:bg-[#5052d0] shadow-md shadow-indigo-200'
                         }`}
                       >
                          {vac.isTaken ? 'إلغاء التأكيد' : 'تأكيد أخذ التطعيم'}
                       </button>
                    </div>
                 ))}
               </div>
            </div>

          </div>
        </main>
      </div>
      
      <AddMeasurementModal 
        isOpen={isAddMeasureOpen} 
        onClose={() => setIsAddMeasureOpen(false)} 
        babyId={id} 
        onAddSuccess={fetchData} 
      />
    </div>
  );
};

export default BabyDetails;
