import express from 'express';
import {
  register,
  login,
  logout,
  googleLogin,
  linkGoogleOAuth,
  unlinkGoogle,
  getMe,
  forgotPassword,
  resetPassword,
  sendOTP,
  verifyOTP,
  updatePassword,
  updateProfile,
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.post('/google-login', googleLogin);
router.post('/link-google-oauth', protect, linkGoogleOAuth);
router.post('/unlink-google', protect, unlinkGoogle);
router.post('/forgot-password', forgotPassword);
router.put('/reset-password/:token', resetPassword);
router.post('/send-otp', sendOTP);
router.post('/verify-otp', verifyOTP);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.put('/update-password', protect, updatePassword);

export default router;
