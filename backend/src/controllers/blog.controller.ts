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
      include: { 
        author: { select: { name: true, email: true } },
        reviewedBy: { select: { name: true, email: true } }
      },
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
    const { title, slug, description, content, category, metaTitle, metaDescription, coverImage, authorId, linkedinLink } = req.body;
    
    // Automatically use logged in user as author, unless it's an admin setting a specific author
    let finalAuthorId = req.user.id;
    if ((req.user.role === 'SUPER_ADMIN' || req.user.role === 'ADMIN') && authorId) {
      finalAuthorId = Number(authorId);
    }

    const blog = await prisma.blogPost.create({
      data: {
        title,
        slug,
        description,
        content,
        coverImage,
        category,
        metaTitle,
        metaDescription,
        linkedinLink,
        authorId: finalAuthorId,
        status: 'PENDING'
      }
    });
    res.status(201).json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create blog' });
  }
};

// Update a blog (Author only)
export const updateBlog = async (req: any, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { title, slug, description, content, category, metaTitle, metaDescription, coverImage, authorId, linkedinLink } = req.body;

    // Check ownership
    const existing = await prisma.blogPost.findUnique({ where: { id: Number(id) } });
    if (!existing) {
      res.status(404).json({ error: 'Blog not found' });
      return;
    }

    if (existing.authorId !== req.user.id && req.user.role !== 'SUPER_ADMIN' && req.user.role !== 'ADMIN') {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }

    // Allow admins to change author
    let finalAuthorId = existing.authorId;
    if ((req.user.role === 'SUPER_ADMIN' || req.user.role === 'ADMIN') && authorId) {
      finalAuthorId = Number(authorId);
    }

    const blog = await prisma.blogPost.update({
      where: { id: Number(id) },
      data: { 
        title, 
        slug, 
        description, 
        content, 
        coverImage,
        category, 
        metaTitle, 
        metaDescription,
        linkedinLink,
        authorId: finalAuthorId,
        status: 'PENDING' // Reset to pending after edit
      }
    });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update blog' });
  }
};

// Admin approve/reject blog
export const reviewBlog = async (req: any, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status } = req.body; // 'APPROVED' or 'REJECTED'

    if (!['APPROVED', 'REJECTED'].includes(status)) {
      res.status(400).json({ error: 'Invalid status' });
      return;
    }

    const blog = await prisma.blogPost.update({
      where: { id: Number(id) },
      data: { 
        status,
        reviewedById: req.user.id
      }
    });
    res.json(blog);
  } catch (error) {
    res.status(500).json({ error: 'Failed to review blog' });
  }
};

// Delete blog
export const deleteBlog = async (req: any, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    if (req.user.role === 'EMPLOYEE') {
      const existing = await prisma.blogPost.findUnique({ where: { id: Number(id) } });
      if (!existing || existing.authorId !== req.user.id) {
        res.status(403).json({ error: 'Not authorized to delete this blog' });
        return;
      }
    }

    await prisma.blogPost.delete({ where: { id: Number(id) } });
    res.json({ message: 'Blog deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete blog' });
  }
};
