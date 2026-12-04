import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import cookieParser from 'cookie-parser';
import compression from 'compression';

import { setCacheHeaders, memoryCacheMiddleware } from './middleware/cache.js';
import errorHandler from './middleware/errorHandler.js';
import sanitizeInputs from './middleware/sanitize.js';

// Route Imports
import authRoutes from './routes/authRoutes.js';
import userRoutes from './routes/userRoutes.js';
import familyRoutes from './routes/familyRoutes.js';
import memberRoutes from './routes/memberRoutes.js';
import donationRoutes from './routes/donationRoutes.js';
import committeeRoutes from './routes/committeeRoutes.js';
import newsRoutes from './routes/newsRoutes.js';
import eventRoutes from './routes/eventRoutes.js';
import lekhaJokhaRoutes from './routes/lekhaJokhaRoutes.js';
import villageRoutes from './routes/villageRoutes.js';
import bloodDonorRoutes from './routes/bloodDonorRoutes.js';
import marriageRoutes from './routes/marriageRoutes.js';
import documentRoutes from './routes/documentRoutes.js';
import galleryRoutes from './routes/galleryRoutes.js';
import panchSettlementRoutes from './routes/panchSettlementRoutes.js';
import roleRoutes from './routes/roleRoutes.js';
import activityLogRoutes from './routes/activityLogRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import searchRoutes from './routes/searchRoutes.js';
import uploadRoutes from './routes/uploadRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import businessRoutes from './routes/businessRoutes.js';
import socialInfoRoutes from './routes/socialInfoRoutes.js';
import contactRoutes from './routes/contactRoutes.js';
import gramUnitRoutes from './routes/gramUnitRoutes.js';
import settingsRoutes from './routes/settingsRoutes.js';
import {
  getGramUnitMembers,
  getGramUnitMemberById,
  createGramUnitMember,
  updateGramUnitMember,
  deleteGramUnitMember,
} from './controllers/gramUnitController.js';
import { protect, authorize, optionalAuth } from './middleware/auth.js';

const app = express();

app.use(helmet());
app.use(compression());

app.set('trust proxy', 1);

const isProduction = process.env.NODE_ENV === 'production';
const configuredOrigins = (process.env.ALLOWED_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);
const developmentOrigins = isProduction
  ? []
  : [
      'http://localhost:5173',
      'http://localhost:3000',
      'http://127.0.0.1:5173',
      'http://127.0.0.1:3000',
    ];
const allowedOrigins = [...new Set([process.env.CLIENT_URL, ...configuredOrigins, ...developmentOrigins].filter(Boolean))];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      if (
        allowedOrigins.includes(origin) ||
        (!isProduction && process.env.ALLOW_VERCEL_PREVIEWS === 'true' && origin.endsWith('.vercel.app'))
      ) {
        return callback(null, true);
      }
      return callback(new Error('CORS not allowed for this origin'), false);
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  })
);
app.options('*', cors());

// Rate Limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: { success: false, message: 'Too many requests, please try again later.' },
});
app.use('/api', limiter);

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());
app.use(sanitizeInputs);

// Auth Limiter
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  message: { success: false, message: 'Too many authentication attempts, please try again later.' },
});
app.use('/api/auth/login', authLimiter);
app.use('/api/auth/google-login', authLimiter);
app.use('/api/auth/register', authLimiter);
app.use('/api/auth/forgot-password', authLimiter);

// Root & Health Endpoints
app.get(['/', '/api', '/api/'], (_req, res) => {
  res.json({
    success: true,
    message: 'Shri Seervi Samaj Konda API Root (Supabase PostgreSQL MVC)',
    status: 'online',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    message: 'Shri Seervi Samaj Konda API is healthy',
    database: 'Supabase PostgreSQL',
  });
});

// Primary Business Modules
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/families', familyRoutes);
app.use('/api/members', memberRoutes);
app.use('/api/donations', donationRoutes);
app.use('/api/committees', setCacheHeaders(60, 300), memoryCacheMiddleware(60), committeeRoutes);
app.use('/api/news', setCacheHeaders(30, 120), memoryCacheMiddleware(30), newsRoutes);
app.use('/api/events', setCacheHeaders(30, 120), memoryCacheMiddleware(30), eventRoutes);
app.use('/api/village', setCacheHeaders(120, 600), memoryCacheMiddleware(120), villageRoutes);
app.use('/api/blood-donors', setCacheHeaders(30, 120), bloodDonorRoutes);
app.use('/api/marriage-profiles', marriageRoutes);
app.use('/api/documents', setCacheHeaders(60, 300), memoryCacheMiddleware(60), documentRoutes);
app.use('/api/gallery', setCacheHeaders(60, 300), memoryCacheMiddleware(60), galleryRoutes);
app.use('/api/lekha-jokha', lekhaJokhaRoutes);
app.use('/api/panch-settlements', memoryCacheMiddleware(30), panchSettlementRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/search', searchRoutes);
app.use('/api/activity-logs', activityLogRoutes);
app.use('/api/upload', uploadRoutes);

// Extended Directory & Administrative Modules
app.use('/api/students', studentRoutes);
app.use('/api/businesses', businessRoutes);
app.use('/api/social-info', socialInfoRoutes);
app.use('/api/contacts', contactRoutes);
app.use('/api/gram-units', gramUnitRoutes);
app.use('/api/settings', settingsRoutes);

// Direct /api/gram-unit-members mounting
app.get('/api/gram-unit-members', optionalAuth, getGramUnitMembers);
app.get('/api/gram-unit-members/:id', optionalAuth, getGramUnitMemberById);
app.post('/api/gram-unit-members', protect, authorize('developer', 'super_admin', 'admin'), createGramUnitMember);
app.put('/api/gram-unit-members/:id', protect, authorize('developer', 'super_admin', 'admin'), updateGramUnitMember);
app.delete('/api/gram-unit-members/:id', protect, authorize('developer', 'super_admin', 'admin'), deleteGramUnitMember);

// Centralized Error Handler
app.use(errorHandler);

export default app;
