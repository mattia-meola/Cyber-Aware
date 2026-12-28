import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertResourceSchema, insertContactSchema } from "@shared/schema";
import { fromZodError } from "zod-validation-error";

export async function registerRoutes(app: Express): Promise<Server> {
  // Middleware per gestire gli errori
  const handleError = (error: any, res: Response) => {
    console.error("API Error:", error);
    return res.status(500).json({ 
      success: false,
      message: "Si è verificato un errore durante l'elaborazione della richiesta." 
    });
  };

  // API Risorse (pubbliche)
  
  // Ottieni tutte le risorse
  app.get("/api/resources", async (_req, res) => {
    try {
      const resources = await storage.getAllResources();
      return res.status(200).json({ 
        success: true,
        data: resources 
      });
    } catch (error) {
      return handleError(error, res);
    }
  });

  // Ottieni risorse per categoria
  app.get("/api/resources/category/:category", async (req, res) => {
    try {
      const { category } = req.params;
      const resources = await storage.getResourcesByCategory(category);
      return res.status(200).json({ 
        success: true,
        data: resources 
      });
    } catch (error) {
      return handleError(error, res);
    }
  });
  
  // Ottieni risorsa per ID
  app.get("/api/resources/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ 
          success: false,
          message: "ID risorsa non valido" 
        });
      }
      
      const resource = await storage.getResource(id);
      if (!resource) {
        return res.status(404).json({ 
          success: false,
          message: "Risorsa non trovata" 
        });
      }
      
      return res.status(200).json({ 
        success: true,
        data: resource 
      });
    } catch (error) {
      return handleError(error, res);
    }
  });

  // Le funzioni account restano disattivate finché non è configurata
  // un'autenticazione con password hashate e sessioni server-side.
  const accountUnavailable = (_req: Request, res: Response) =>
    res.status(503).json({
      success: false,
      message: "Servizio account temporaneamente non disponibile.",
    });

  app.post("/api/auth/register", accountUnavailable);
  app.post("/api/auth/login", accountUnavailable);

  // API Contatti
  app.post("/api/contacts", async (req, res) => {
    try {
      // Validazione dati di contatto
      const result = insertContactSchema.safeParse(req.body);
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          success: false,
          message: validationError.message,
          errors: validationError.details 
        });
      }
      
      // Salva il messaggio di contatto
      const contact = await storage.createContact(result.data);
      
      return res.status(201).json({
        success: true,
        message: "Messaggio inviato con successo",
        data: contact
      });
    } catch (error) {
      return handleError(error, res);
    }
  });

  // Le API amministrative sono disabilitate finché non esiste
  // un middleware di autenticazione e autorizzazione verificato.
  app.use("/api/admin", (_req, res) => {
    return res.status(503).json({
      success: false,
      message: "API amministrative non disponibili.",
    });
  });

  const httpServer = createServer(app);
  return httpServer;
}
