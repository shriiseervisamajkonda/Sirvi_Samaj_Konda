import express from 'express';
import {
  getGramUnitPublicDetails,
  getGramUnits,
  getGramUnitById,
  createGramUnit,
  updateGramUnit,
  deleteGramUnit,
  getGramUnitMembers,
  getGramUnitMemberById,
  createGramUnitMember,
  updateGramUnitMember,
  deleteGramUnitMember,
} from '../controllers/gramUnitController.js';
import { protect, authorize, optionalAuth } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.get('/public/details', optionalAuth, getGramUnitPublicDetails);
router.get('/', optionalAuth, getGramUnits);
router.get('/members', optionalAuth, getGramUnitMembers);
router.get('/members/:id', optionalAuth, getGramUnitMemberById);
router.get('/:id', optionalAuth, getGramUnitById);

// Protected routes
router.use(protect);
router.post('/', authorize('developer', 'super_admin', 'admin'), createGramUnit);
router.put('/:id', authorize('developer', 'super_admin', 'admin'), updateGramUnit);
router.delete('/:id', authorize('developer', 'super_admin', 'admin'), deleteGramUnit);
router.post('/members', authorize('developer', 'super_admin', 'admin'), createGramUnitMember);
router.put('/members/:id', authorize('developer', 'super_admin', 'admin'), updateGramUnitMember);
router.delete('/members/:id', authorize('developer', 'super_admin', 'admin'), deleteGramUnitMember);

export default router;
