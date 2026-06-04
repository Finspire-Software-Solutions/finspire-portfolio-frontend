import { Router } from 'express';
import { getAllUsers, createUser, updateUser, deleteUser } from '../controllers/user.controller';
import { resetPassword } from '../controllers/resetPassword.controller';
import { authenticateToken } from '../middleware/auth';
import { requireRole } from '../middleware/role';

const router = Router();

// Only Super Admin and Admin can manage users (Admin can only manage employees, which should be handled in controller logic, but for now we restrict route access generally)
router.use(authenticateToken);
router.use(requireRole(['SUPER_ADMIN', 'ADMIN']));

router.get('/', getAllUsers);
router.post('/', createUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);
router.post('/reset-password', resetPassword);

export default router;
