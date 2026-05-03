import React, { useState } from 'react';
import axios from 'axios';
import { FiX } from 'react-icons/fi';

const AddMeasurementModal = ({ isOpen, onClose, babyId, onAddSuccess }) => {
  const [formData, setFormData] = useState({
    weight: '',
    height: '',
    date: new Date().toISOString().split('T')[0],
    breastfeedingsPerDay: '',
    mealsPerDay: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        babyId,
        weight: parseFloat(formData.weight),
        height: parseFloat(formData.height),
        date: formData.date,
        breastfeedingsPerDay: Number(formData.breastfeedingsPerDay),
        mealsPerDay: Number(formData.mealsPerDay)
      };
      await axios.post('http://localhost:5000/api/measurements', payload);
      onAddSuccess();
      onClose();
      // reset form
      setFormData({
        weight: '', height: '', date: new Date().toISOString().split('T')[0], breastfeedingsPerDay: '', mealsPerDay: ''
      });
    } catch (err) {
      setError(err.response?.data?.message || 'حدث خطأ أثناء إضافة القياس');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/50 backdrop-blur-sm" dir="rtl">
      <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-2xl font-bold text-gray-800">إضافة قياس جديد</h2>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors">
            <FiX className="text-xl" />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6">
          {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-xl text-sm">{error}</div>}
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-1">تاريخ القياس</label>
              <input 
                type="date" 
                name="date" 
                required 
                value={formData.date} 
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#6063ee] focus:border-transparent outline-none transition-all"
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">الوزن (كجم)</label>
                <input 
                  type="number" 
                  step="0.01"
                  name="weight" 
                  required 
                  value={formData.weight} 
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#6063ee] focus:border-transparent outline-none transition-all"
                  placeholder="الوزن الحالي"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">الطول (سم)</label>
                <input 
                  type="number" 
                  step="0.1"
                  name="height" 
                  required 
                  value={formData.height} 
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-[#6063ee] focus:border-transparent outline-none transition-all"
                  placeholder="الطول الحالي"
                />
              </div>
            </div>

            {/* Nutrition */}
            <div className="pt-4 border-t border-gray-100">
              <h3 className="text-sm font-bold text-gray-800 mb-3">التغذية اليومية</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">عدد الرضعات يومياً</label>
                  <input 
                    type="number" step="1" name="breastfeedingsPerDay" value={formData.breastfeedingsPerDay} onChange={handleChange}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#6063ee] outline-none"
                    placeholder="مثال: 8"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">عدد الوجبات الصلبة</label>
                  <input 
                    type="number" step="1" name="mealsPerDay" value={formData.mealsPerDay} onChange={handleChange}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#6063ee] outline-none"
                    placeholder="مثال: 3"
                  />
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
              {loading ? 'جاري الإضافة...' : 'حفظ القياس'}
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

export default AddMeasurementModal;
