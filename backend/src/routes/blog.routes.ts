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
router.delete('/my-blogs/:id', deleteBlog);

// Admin/SuperAdmin routes
router.get('/', requireRole(['ADMIN', 'SUPER_ADMIN']), getAllBlogs);
router.put('/:id/review', requireRole(['ADMIN', 'SUPER_ADMIN']), reviewBlog);
router.delete('/:id', requireRole(['ADMIN', 'SUPER_ADMIN']), deleteBlog);

export default router;
