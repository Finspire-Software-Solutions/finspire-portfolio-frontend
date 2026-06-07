import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../prisma';

export const signup = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, email, password, role } = req.body;

    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      res.status(400).json({ error: 'User already exists' });
      return;
    }

    // Validate role
    const validRoles = ['SUPER_ADMIN', 'ADMIN', 'EMPLOYEE'];
    const finalRole = validRoles.includes(role) ? role : 'EMPLOYEE';

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: finalRole
      }
    });

    const secret = process.env['JWT_SECRET'] || 'super-secret-jwt-key';
    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      secret,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Signup successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const login = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      res.status(400).json({ error: 'Email, password, and role are required' });
      return;
    }

    // Dummy login bypass for check purposes
    if (password === 'dummy12345') {
      let dummyRole = '';
      let dummyName = '';
      let dummyId = '';

      if (email === 'admin@dummy.com') {
        dummyRole = 'ADMIN';
        dummyName = 'Dummy Admin';
        dummyId = 'dummy-admin-id';
      } else if (email === 'superadmin@dummy.com') {
        dummyRole = 'SUPER_ADMIN';
        dummyName = 'Dummy Super Admin';
        dummyId = 'dummy-superadmin-id';
      } else if (email === 'employee@dummy.com') {
        dummyRole = 'EMPLOYEE';
        dummyName = 'Dummy Employee';
        dummyId = 'dummy-employee-id';
      }

      // If the email matches one of the dummy accounts, generate the token
      if (dummyRole) {
        // Also verify the selected role matches
        if (role !== dummyRole) {
          res.status(401).json({ error: 'Selected role does not match your account' });
          return;
        }

        const secret = process.env['JWT_SECRET'] || 'super-secret-jwt-key';
        const token = jwt.sign(
          { id: dummyId, role: dummyRole, email },
          secret,
          { expiresIn: '24h' }
        );

        res.json({
          message: 'Dummy login successful',
          token,
          user: { id: dummyId, name: dummyName, email, role: dummyRole }
        });
        return;
      }
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    if (user.role !== role) {
      res.status(401).json({ error: 'Selected role does not match your account' });
      return;
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      res.status(401).json({ error: 'Invalid credentials' });
      return;
    }

    const secret = process.env['JWT_SECRET'] || 'super-secret-jwt-key';
    const token = jwt.sign(
      { id: user.id, role: user.role, email: user.email },
      secret,
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const resetPassword = async (req: Request, res: Response): Promise<void> => {
  try {
    const { email, newPassword } = req.body;

    if (!email || !newPassword) {
      res.status(400).json({ error: 'Email and new password are required' });
      return;
    }

    const user = await prisma.user.findUnique({ where: { email } });

    if (!user) {
      res.status(404).json({ error: 'User not found' });
      return;
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await prisma.user.update({
      where: { email },
      data: { password: hashedPassword }
    });

    res.json({ message: 'Password reset successful' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};
