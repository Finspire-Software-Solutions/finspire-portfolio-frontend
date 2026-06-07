import { Router } from 'express';
import { getAllProjects, getMyProjects, createProject, updateProject, deleteProject, getPublishedProjects } from '../controllers/project.controller';
import { authenticateToken } from '../middleware/auth';
import { requireRole } from '../middleware/role';

const router = Router();

// Public routes
router.get('/published', getPublishedProjects);

router.use(authenticateToken);

// Employee routes
router.get('/my-projects', requireRole(['EMPLOYEE', 'ADMIN']), getMyProjects);

// Admin/SuperAdmin routes
router.get('/', requireRole(['ADMIN', 'SUPER_ADMIN']), getAllProjects);
router.post('/', requireRole(['ADMIN', 'SUPER_ADMIN']), createProject);
router.put('/:id', requireRole(['ADMIN', 'SUPER_ADMIN', 'EMPLOYEE']), updateProject); // Employees can also update their project status possibly
router.delete('/:id', requireRole(['ADMIN', 'SUPER_ADMIN']), deleteProject);

export default router;
