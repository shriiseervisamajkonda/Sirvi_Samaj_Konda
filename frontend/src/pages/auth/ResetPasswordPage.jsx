import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiLock, FiArrowLeft, FiShield } from 'react-icons/fi';
import toast from 'react-hot-toast';
import { authAPI } from '../../services/api';
import { PASSWORD_PATTERN, PASSWORD_REQUIREMENTS } from '../../utils/passwordPolicy';

const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [loading, setLoading] = useState(false);

  const preventEnterSubmit = (event) => {
    if (event.key === 'Enter' && event.target.tagName !== 'TEXTAREA') {
      event.preventDefault();
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (loading) return;
    if (!PASSWORD_PATTERN.test(password)) {
      toast.error(PASSWORD_REQUIREMENTS);
      return;
    }
    if (password !== confirmation) {
      toast.error('दोनों पासवर्ड समान होने चाहिए');
      return;
    }
    setLoading(true);
    try {
      const response = await authAPI.resetPassword(token, password);
      toast.success(response.data.message);
      navigate('/login', { replace: true });
    } catch (error) {
      toast.error(error.response?.data?.message || 'पासवर्ड रीसेट नहीं हो सका');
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
            <FiLock className="w-8 h-8 text-[#C85A17]" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            पासवर्ड रीसेट (Reset Password)
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            अपने खाते के लिए नया सुरक्षित पासवर्ड सेट करें।
          </p>
        </div>

        <form onKeyDown={preventEnterSubmit} onSubmit={handleSubmit} className="space-y-4 mb-6">
          <div>
            <label htmlFor="reset-password" className="block text-sm font-semibold text-gray-700 dark:text-slate-200 mb-1.5">नया पासवर्ड</label>
            <input id="reset-password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="new-password" required className="w-full px-4 py-3 border border-gray-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 dark:text-white focus:outline-none focus:border-[#C85A17]" />
          </div>
          <div>
            <label htmlFor="reset-confirmation" className="block text-sm font-semibold text-gray-700 dark:text-slate-200 mb-1.5">पासवर्ड की पुष्टि</label>
            <input id="reset-confirmation" type="password" value={confirmation} onChange={(event) => setConfirmation(event.target.value)} autoComplete="new-password" required className="w-full px-4 py-3 border border-gray-200 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 dark:text-white focus:outline-none focus:border-[#C85A17]" />
          </div>
          <div className="bg-[#FFF8EC] dark:bg-slate-700/50 border border-[#E8DCC8] dark:border-slate-600 rounded-xl p-3 text-xs text-[#766A60] dark:text-slate-300 flex gap-2">
            <FiShield className="w-4 h-4 text-[#C85A17] shrink-0" /> {PASSWORD_REQUIREMENTS}
          </div>
          <button type="submit" disabled={loading || !token} className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl disabled:opacity-50 flex items-center justify-center gap-2">
            {loading && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
            पासवर्ड रीसेट करें
          </button>
        </form>

        <div className="space-y-3">
          <Link
            to="/login"
            className="w-full py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center gap-2 text-sm"
          >
            <FiArrowLeft className="w-4 h-4" /> लॉगिन पृष्ठ पर जाएं (Go to Login)
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default ResetPasswordPage;
