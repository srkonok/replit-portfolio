import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import nodemailer from "nodemailer";

// Create email transporter for AWS SES
const createEmailTransporter = () => {
  const config = {
    host: "email-smtp.ap-southeast-1.amazonaws.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env.AWS_SMTP_USERNAME || "AKIAUTQIVMJRNQZJZRZP",
      pass: process.env.AWS_SMTP_PASSWORD || "BANXA7AclGsvYFrA5T99nXKtnvDMAsJuCgQ5pODQlHzJ"
    }
  };
  
  console.log('Email config:', {
    ...config,
    auth: { user: config.auth.user, pass: '***' }
  });
  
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

      // Debug: Log environment variables
      console.log('Environment check:', {
        username: process.env.AWS_SMTP_USERNAME,
        hasPassword: !!process.env.AWS_SMTP_PASSWORD
      });

      // Check if valid AWS credentials are available
      const hasValidCredentials = process.env.AWS_SMTP_USERNAME && 
                                  process.env.AWS_SMTP_USERNAME !== 'AWS_API_KEY' &&
                                  process.env.AWS_SMTP_PASSWORD &&
                                  process.env.AWS_SMTP_PASSWORD !== 'BANXA7AclGsvYFrA5T99nXKtnvDMAsJuCgQ5pODQlHzJ';
      
      console.log('Has valid credentials:', hasValidCredentials);

      if (hasValidCredentials) {
        const transporter = createEmailTransporter();

        // Email to yourself (notification)
        const mailOptions = {
          from: process.env.FROM_EMAIL || 'srkonok20@gmail.com',
          to: process.env.TO_EMAIL || 'srkonok20@gmail.com',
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

  const httpServer = createServer(app);

  return httpServer;
}
