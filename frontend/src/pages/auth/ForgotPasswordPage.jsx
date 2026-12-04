import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMail, FiArrowLeft, FiShield } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { authAPI } from '../../services/api';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    try {
      const response = await authAPI.forgotPassword({ email });
      setSubmitted(true);
      toast.success(response.data.message);
    } catch (error) {
      toast.error(error.response?.data?.message || 'रीसेट लिंक भेजने में त्रुटि हुई');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-blue-50 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white dark:bg-slate-800 rounded-3xl shadow-xl border border-gray-100 dark:border-slate-700 p-8"
      >
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-amber-100 dark:bg-amber-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-amber-200">
            <FiMail className="w-8 h-8 text-[#C85A17]" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            पासवर्ड रीसेट (Password Reset)
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            अपने पंजीकृत ईमेल पर सुरक्षित रीसेट लिंक प्राप्त करें।
          </p>
        </div>

        {submitted ? (
          <div className="bg-[#FFF8EC] dark:bg-slate-700/50 border border-[#E8DCC8] dark:border-slate-600 rounded-2xl p-5 mb-6 text-sm text-[#2B211B] dark:text-slate-200 flex items-start gap-2.5">
            <FiShield className="w-5 h-5 text-[#C85A17] shrink-0 mt-0.5" />
            <p>यदि यह ईमेल पंजीकृत है, तो एक घंटे के लिए मान्य रीसेट लिंक भेज दिया गया है। कृपया अपना इनबॉक्स और स्पैम फ़ोल्डर जांचें।</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 mb-6">
            <div>
              <label htmlFor="forgot-email" className="block text-sm font-semibold text-gray-700 dark:text-slate-200 mb-1.5">
                पंजीकृत ईमेल (Registered Email)
              </label>
              <input
                id="forgot-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                autoComplete="email"
                inputMode="email"
                required
                className="w-full px-4 py-3 border border-gray-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 dark:text-white focus:outline-none focus:border-[#C85A17]"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
              रीसेट लिंक भेजें
            </button>
          </form>
        )}

        <div className="space-y-3">
          <Link
            to="/login"
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 text-sm"
          >
            <FiArrowLeft className="w-4 h-4" /> लॉगिन पृष्ठ पर वापस जाएं (Back to Login)
          </Link>
        </div>

        <p className="text-center text-xs text-gray-400 dark:text-gray-500 mt-6">
          श्री सीरवी समाज कोणदा • आधिकारिक पोर्टल
        </p>
      </motion.div>
    </div>
  );
};

export default ForgotPasswordPage;
