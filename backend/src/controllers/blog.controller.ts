import { Request, Response } from 'express';
import { prisma } from '../prisma';

// Get public blogs (Approved only)
export const getPublicBlogs = async (req: Request, res: Response): Promise<void> => {
  try {
    const blogs = await prisma.blogPost.findMany({
      where: { status: 'APPROVED' },
      include: { author: { select: { name: true } } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch blogs' });
  }
};

// Get all blogs (Admin review)
export const getAllBlogs = async (req: Request, res: Response): Promise<void> => {
  try {
    const blogs = await prisma.blogPost.findMany({
      include: { author: { select: { name: true, email: true } } },
      orderBy: { createdAt: 'desc' }
    });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch blogs' });
  }
};

// Get blogs by the logged-in employee
export const getMyBlogs = async (req: any, res: Response): Promise<void> => {
  try {
    const blogs = await prisma.blogPost.findMany({
      where: { authorId: req.user.id },
      orderBy: { createdAt: 'desc' }
    });
    res.json(blogs);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch your blogs' });
  }
};

// Create a blog post
export const createBlog = async (req: any, res: Response): Promise<void> => {
  try {
    const { title, content } = req.body;
    const blog = await prisma.blogPost.create({
      data: {
        title,
        content,
        authorId: req.user.id,
        status: 'PENDING'
      }
    });
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create blog' });
  }
};

// Update own blog post
export const updateBlog = async (req: any, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, content } = req.body;

    // verify ownership
    const existing = await prisma.blogPost.findUnique({ where: { id: Number(id) } });
    if (!existing || existing.authorId !== req.user.id) {
      res.status(403).json({ error: 'Not authorized to edit this blog' });
      return;
    }

    const blog = await prisma.blogPost.update({
      where: { id: Number(id) },
      data: { title, content, status: 'PENDING' } // resetting status to pending on edit
    });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update blog' });
  }
};

// Admin approve/reject blog
export const reviewBlog = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'APPROVED' or 'REJECTED'

    if (!['APPROVED', 'REJECTED'].includes(status)) {
      res.status(400).json({ error: 'Invalid status' });
      return;
    }

    const blog = await prisma.blogPost.update({
      where: { id: Number(id) },
      data: { status }
    });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to review blog' });
  }
};

// Delete blog
export const deleteBlog = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    await prisma.blogPost.delete({ where: { id: Number(id) } });
    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete blog' });
  }
};
