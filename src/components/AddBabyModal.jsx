import React, { useState } from 'react';
import axios from 'axios';
import { FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const AddBabyModal = ({ isOpen, onClose, onAddSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    birthDate: '',
    gender: 'male',
    initialWeight: '',
    initialHeight: '',
    fatherHeight: '',
    motherHeight: '',
    geneticHeightIssues: false,
    thyroidIssues: false,
    syndrome: 'none'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { user } = useAuth();

  if (!isOpen) return null;

  const handleChange = (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        ...formData,
        initialWeight: Number(formData.initialWeight),
        initialHeight: Number(formData.initialHeight),
        fatherHeight: Number(formData.fatherHeight),
        motherHeight: Number(formData.motherHeight),
        userEmail: user?.email,
      };
      await axios.post('http://localhost:5000/api/babies', payload);
      onAddSuccess();
      onClose();
      setFormData({
        name: '', birthDate: '', gender: 'male', initialWeight: '', initialHeight: '',
        fatherHeight: '', motherHeight: '', geneticHeightIssues: false, thyroidIssues: false, syndrome: 'none'
      });
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ أثناء إضافة الطفل');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm" dir="rtl">
      <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800">إضافة طفل جديد</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
            <FiX className="text-xl" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm">{error}</div>}
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">اسم الطفل</label>
              <input 
                type="text" 
                name="name" 
                required 
                value={formData.name} 
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#6063ee] focus:border-transparent outline-none transition-all"
                placeholder="أدخل اسم الطفل"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">تاريخ الميلاد</label>
                <input 
                  type="date" 
                  name="birthDate" 
                  required 
                  value={formData.birthDate} 
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#6063ee] focus:border-transparent outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">النوع</label>
                <select 
                  name="gender" 
                  value={formData.gender} 
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#6063ee] focus:border-transparent outline-none transition-all"
                >
                  <option value="male">ذكر</option>
                  <option value="female">أنثى</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">الوزن المبدئي (كجم)</label>
                <input 
                  type="number" 
                  step="0.01"
                  name="initialWeight" 
                  required 
                  value={formData.initialWeight} 
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#6063ee] focus:border-transparent outline-none transition-all"
                  placeholder="مثال: 3.5"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">الطول المبدئي (سم)</label>
                <input 
                  type="number" 
                  step="0.1"
                  name="initialHeight" 
                  required 
                  value={formData.initialHeight} 
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#6063ee] focus:border-transparent outline-none transition-all"
                  placeholder="مثال: 50"
                />
              </div>
            </div>

            {/* Medical & Genetic History */}
            <div className="pt-4 border-t border-gray-100">
              <h3 className="text-sm font-bold text-gray-800 mb-3">التاريخ العائلي والطبي</h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">طول الأب (سم) *</label>
                  <input 
                    type="number" step="1" name="fatherHeight" required value={formData.fatherHeight} onChange={handleChange}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#6063ee] outline-none"
                    placeholder="مثال: 175"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">طول الأم (سم) *</label>
                  <input 
                    type="number" step="1" name="motherHeight" required value={formData.motherHeight} onChange={handleChange}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#6063ee] outline-none"
                    placeholder="مثال: 160"
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="geneticHeightIssues" checked={formData.geneticHeightIssues} onChange={handleChange} className="w-4 h-4 text-[#6063ee] rounded" />
                  <span className="text-sm text-gray-700">توجد مشاكل وراثية في الطول بالعائلة</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" name="thyroidIssues" checked={formData.thyroidIssues} onChange={handleChange} className="w-4 h-4 text-[#6063ee] rounded" />
                  <span className="text-sm text-gray-700">توجد مشاكل في الغدة الدرقية (الأم أو الطفل)</span>
                </label>
                
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1 mt-2">متلازمات</label>
                  <select name="syndrome" value={formData.syndrome} onChange={handleChange} className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#6063ee] outline-none">
                    <option value="none">لا توجد</option>
                    <option value="down_syndrome">متلازمة داون</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 flex gap-3">
            <button 
              type="submit" 
              disabled={loading}
              className="flex-1 bg-[#6063ee] hover:bg-[#5052d0] text-white py-3 rounded-xl font-bold transition-all disabled:opacity-50"
            >
              {loading ? 'جاري الإضافة...' : 'حفظ البيانات'}
            </button>
            <button 
              type="button" 
              onClick={onClose}
              className="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl font-bold transition-all"
            >
              إلغاء
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBabyModal;
