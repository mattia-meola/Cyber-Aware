import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertWaitlistSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // prefix all routes with /api
  
  app.post("/api/waitlist", async (req, res) => {
    try {
      // Validate the request body
      const result = insertWaitlistSchema.safeParse(req.body);
      
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          message: validationError.message,
          errors: validationError.details 
        });
      }
      
      const waitlistEntry = result.data;
      
      // Check if email already exists
      const existingEntry = await storage.getWaitlistByEmail(waitlistEntry.email);
      if (existingEntry) {
        return res.status(409).json({ 
          message: "This email is already registered in our waitlist." 
        });
      }
      
      // Add to waitlist
      const newEntry = await storage.addToWaitlist(waitlistEntry);
      
      return res.status(201).json({
        success: true,
        message: "Successfully added to waitlist!",
        data: newEntry
      });
    } catch (error) {
      console.error("Error adding to waitlist:", error);
      return res.status(500).json({ 
        message: "An error occurred while processing your request." 
      });
    }
  });

  app.get("/api/waitlist", async (_req, res) => {
    try {
      const waitlist = await storage.getAllWaitlist();
      return res.status(200).json({ 
        success: true,
        data: waitlist 
      });
    } catch (error) {
      console.error("Error getting waitlist:", error);
      return res.status(500).json({ 
        message: "An error occurred while fetching the waitlist." 
      });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
