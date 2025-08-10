import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import nodemailer from "nodemailer";
import { insertBlogPostSchema, type BlogPost, type InsertBlogPost } from "@shared/schema";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";

// Create email transporter for AWS SES
const createEmailTransporter = () => {
  const config = {
    host: process.env.MAIL_HOST || "email-smtp.ap-southeast-1.amazonaws.com",
    port: parseInt(process.env.MAIL_PORT || "587"),
    secure: false,
    auth: {
      user: process.env.MAIL_USERNAME || "AKIATI2ZC52IYDA3CUNO",
      pass: process.env.MAIL_PASSWORD || "BANXA7AclGsvYFrA5T99nXKtnvDMAsJuCgQ5pODQlHzJ"
    }
  };
  
  return nodemailer.createTransport(config);
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form endpoint
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, message } = req.body;

      // Validate required fields
      if (!name || !email || !message) {
        return res.status(400).json({ 
          error: 'All fields are required' 
        });
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        return res.status(400).json({ 
          error: 'Invalid email format' 
        });
      }

      // Email sending is now enabled with AWS SES credentials
      const hasValidCredentials = true;

      if (hasValidCredentials) {
        const transporter = createEmailTransporter();

        // Email to yourself (notification)
        const mailOptions = {
          from: `${process.env.MAIL_FROM_NAME || 'Shahriar Rahman'} <${process.env.MAIL_FROM_ADDRESS || 'srkonok20@gmail.com'}>`,
          to: process.env.MAIL_FROM_ADDRESS || 'srkonok20@gmail.com',
          subject: `Portfolio Contact: Message from ${name}`,
          html: `
            <h3>New Contact Form Submission</h3>
            <p><strong>Name:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Message:</strong></p>
            <div style="background: #f5f5f5; padding: 15px; border-radius: 5px; margin: 10px 0;">
              ${message.replace(/\n/g, '<br>')}
            </div>
            <hr>
            <p><em>This message was sent through your portfolio contact form.</em></p>
          `
        };

        await transporter.sendMail(mailOptions);
      } else {
        // Log the message for development (in production, you'd want to store this in a database)
        console.log('📧 Contact Form Submission (Email credentials not configured):');
        console.log('Name:', name);
        console.log('Email:', email);
        console.log('Message:', message);
        console.log('---');
      }

      res.json({ 
        success: true, 
        message: 'Message sent successfully!' 
      });

    } catch (error) {
      console.error('Email sending error:', error);
      res.status(500).json({ 
        error: 'Failed to send message. Please try again.' 
      });
    }
  });

  // Helper function to generate slug from title
  const generateSlug = (title: string): string => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();
  };

  // Blog API routes
  
  // Get all published blog posts (public)
  app.get('/api/blog/posts', async (req, res) => {
    try {
      const posts = await storage.getPublishedBlogPosts();
      res.json(posts);
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      res.status(500).json({ error: 'Failed to fetch blog posts' });
    }
  });

  // Get all blog posts including drafts (admin)
  app.get('/api/blog/admin/posts', async (req, res) => {
    try {
      const posts = await storage.getAllBlogPosts();
      res.json(posts);
    } catch (error) {
      console.error('Error fetching all blog posts:', error);
      res.status(500).json({ error: 'Failed to fetch blog posts' });
    }
  });

  // Get a single blog post by slug
  app.get('/api/blog/posts/:slug', async (req, res) => {
    try {
      const { slug } = req.params;
      const post = await storage.getBlogPostBySlug(slug);
      
      if (!post) {
        return res.status(404).json({ error: 'Blog post not found' });
      }
      
      res.json(post);
    } catch (error) {
      console.error('Error fetching blog post:', error);
      res.status(500).json({ error: 'Failed to fetch blog post' });
    }
  });

  // Create a new blog post
  app.post('/api/blog/posts', async (req, res) => {
    try {
      const validatedData = insertBlogPostSchema.parse(req.body);
      
      // Generate slug if not provided
      if (!validatedData.slug) {
        validatedData.slug = generateSlug(validatedData.title);
      }
      
      // Check if slug already exists
      const existingPost = await storage.getBlogPostBySlug(validatedData.slug);
      if (existingPost) {
        validatedData.slug = `${validatedData.slug}-${Date.now()}`;
      }
      
      const newPost = await storage.createBlogPost(validatedData);
      res.status(201).json(newPost);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({ error: validationError.toString() });
      }
      console.error('Error creating blog post:', error);
      res.status(500).json({ error: 'Failed to create blog post' });
    }
  });

  // Update a blog post
  app.put('/api/blog/posts/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const postId = parseInt(id);
      
      if (isNaN(postId)) {
        return res.status(400).json({ error: 'Invalid post ID' });
      }
      
      const validatedData = insertBlogPostSchema.partial().parse(req.body);
      
      // Generate new slug if title changed
      if (validatedData.title && !validatedData.slug) {
        validatedData.slug = generateSlug(validatedData.title);
      }
      
      const updatedPost = await storage.updateBlogPost(postId, validatedData);
      
      if (!updatedPost) {
        return res.status(404).json({ error: 'Blog post not found' });
      }
      
      res.json(updatedPost);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const validationError = fromZodError(error);
        return res.status(400).json({ error: validationError.toString() });
      }
      console.error('Error updating blog post:', error);
      res.status(500).json({ error: 'Failed to update blog post' });
    }
  });

  // Delete a blog post
  app.delete('/api/blog/posts/:id', async (req, res) => {
    try {
      const { id } = req.params;
      const postId = parseInt(id);
      
      if (isNaN(postId)) {
        return res.status(400).json({ error: 'Invalid post ID' });
      }
      
      const deleted = await storage.deleteBlogPost(postId);
      
      if (!deleted) {
        return res.status(404).json({ error: 'Blog post not found' });
      }
      
      res.json({ message: 'Blog post deleted successfully' });
    } catch (error) {
      console.error('Error deleting blog post:', error);
      res.status(500).json({ error: 'Failed to delete blog post' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
