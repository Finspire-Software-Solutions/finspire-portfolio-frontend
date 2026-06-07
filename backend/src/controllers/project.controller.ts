import { Request, Response } from 'express';
import { prisma } from '../prisma';

// Get all projects (Admin)
export const getAllProjects = async (req: Request, res: Response): Promise<void> => {
  try {
    const projects = await prisma.project.findMany({
      include: { assignedTo: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

// Get published projects (Public)
export const getPublishedProjects = async (req: Request, res: Response): Promise<void> => {
  try {
    const projects = await prisma.project.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: 'desc' }
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch published projects' });
  }
};

// Get projects for logged-in employee
export const getMyProjects = async (req: any, res: Response): Promise<void> => {
  try {
    const projects = await prisma.project.findMany({
      where: { userId: req.user.id },
      include: { assignedTo: { select: { name: true, email: true } } }
    });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch projects' });
  }
};

// Create project
export const createProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { 
      name, description, status, userId, requirements, attachment, isPublished,
      category, client, appUrl, year, duration, teamSize, services, tags, challenge, solution, results
    } = req.body;
    const project = await prisma.project.create({
      data: { 
        name, description, status, userId, requirements, attachment, isPublished: isPublished || false,
        category, client, appUrl, year, duration, teamSize, services, tags, challenge, solution, results
      }
    });
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create project' });
  }
};

// Update project
export const updateProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { 
      name, description, status, userId, requirements, attachment, isPublished,
      category, client, appUrl, year, duration, teamSize, services, tags, challenge, solution, results
    } = req.body;
    const project = await prisma.project.update({
      where: { id: Number(id) },
      data: { 
        ...(name !== undefined && { name }),
        ...(description !== undefined && { description }),
        ...(status !== undefined && { status }),
        ...(userId !== undefined && { userId }),
        ...(requirements !== undefined && { requirements }),
        ...(attachment !== undefined && { attachment }),
        ...(isPublished !== undefined && { isPublished }),
        ...(category !== undefined && { category }),
        ...(client !== undefined && { client }),
        ...(appUrl !== undefined && { appUrl }),
        ...(year !== undefined && { year }),
        ...(duration !== undefined && { duration }),
        ...(teamSize !== undefined && { teamSize }),
        ...(services !== undefined && { services }),
        ...(tags !== undefined && { tags }),
        ...(challenge !== undefined && { challenge }),
        ...(solution !== undefined && { solution }),
        ...(results !== undefined && { results })
      }
    });
    res.json(project);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update project' });
  }
};

// Delete project
export const deleteProject = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    await prisma.project.delete({ where: { id: Number(id) } });
    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete project' });
  }
};
