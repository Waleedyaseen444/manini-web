import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertContactSubmissionSchema, 
  insertEarlyAccessSignupSchema,
  insertCommunityStorySchema 
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = insertContactSubmissionSchema.parse(req.body);
      const submission = await storage.createContactSubmission(validatedData);
      
      res.json({ 
        success: true, 
        message: "Thank you for your submission! We'll be in touch soon.",
        id: submission.id 
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        res.status(400).json({ 
          success: false, 
          message: "Please check your form data",
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "An error occurred while processing your submission. Please try again." 
        });
      }
    }
  });

  // Early access signup
  app.post("/api/early-access", async (req, res) => {
    try {
      const validatedData = insertEarlyAccessSignupSchema.parse(req.body);
      
      // Check if email already exists
      const existingSignup = await storage.getEarlyAccessSignupByEmail(validatedData.email);
      if (existingSignup) {
        res.status(409).json({ 
          success: false, 
          message: "This email is already registered for early access." 
        });
        return;
      }

      const signup = await storage.createEarlyAccessSignup(validatedData);
      
      res.json({ 
        success: true, 
        message: "Welcome to the early access community! You'll receive updates as we approach launch.",
        id: signup.id 
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        res.status(400).json({ 
          success: false, 
          message: "Please check your form data",
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "An error occurred while processing your signup. Please try again." 
        });
      }
    }
  });

  // Community story submission
  app.post("/api/community-stories", async (req, res) => {
    try {
      const validatedData = insertCommunityStorySchema.parse(req.body);
      const story = await storage.createCommunityStory(validatedData);
      
      res.json({ 
        success: true, 
        message: "Thank you for sharing your story! It helps us understand the community's needs better.",
        id: story.id 
      });
    } catch (error: any) {
      if (error.name === 'ZodError') {
        res.status(400).json({ 
          success: false, 
          message: "Please check your form data",
          errors: error.errors 
        });
      } else {
        res.status(500).json({ 
          success: false, 
          message: "An error occurred while processing your story. Please try again." 
        });
      }
    }
  });

  // Get early access count (for displaying progress)
  app.get("/api/early-access/count", async (req, res) => {
    try {
      const count = await storage.getEarlyAccessCount();
      res.json({ count });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Unable to fetch early access count." 
      });
    }
  });

  // Get public community stories
  app.get("/api/community-stories/public", async (req, res) => {
    try {
      const stories = await storage.getPublicCommunityStories();
      res.json({ stories });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Unable to fetch community stories." 
      });
    }
  });

  // Admin endpoints for viewing submissions (basic implementation)
  app.get("/api/admin/contact-submissions", async (req, res) => {
    try {
      const submissions = await storage.getContactSubmissions();
      res.json({ submissions });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Unable to fetch contact submissions." 
      });
    }
  });

  app.get("/api/admin/early-access", async (req, res) => {
    try {
      const signups = await storage.getEarlyAccessSignups();
      res.json({ signups });
    } catch (error) {
      res.status(500).json({ 
        success: false, 
        message: "Unable to fetch early access signups." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
