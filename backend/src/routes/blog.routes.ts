import { Router } from 'express';
import { 
  getPublicBlogs, 
  getAllBlogs, 
  getMyBlogs, 
  createBlog, 
  updateBlog, 
  reviewBlog, 
  deleteBlog 
} from '../controllers/blog.controller';
import { authenticateToken } from '../middleware/auth';
import { requireRole } from '../middleware/role';

const router = Router();

// Public route (no auth required)
router.get('/public', getPublicBlogs);

// Protected routes
router.use(authenticateToken);

// Employee routes
router.get('/my-blogs', getMyBlogs);
router.post('/', createBlog);
router.put('/:id', updateBlog);

// Admin/SuperAdmin routes
router.get('/', requireRole(['ADMIN', 'SUPER_ADMIN']), getAllBlogs);
router.put('/:id/review', requireRole(['ADMIN', 'SUPER_ADMIN']), reviewBlog);

// Unified delete route
router.delete('/:id', deleteBlog);

export default router;
