import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserSchema, loginUserSchema, insertResourceSchema, insertContactSchema } from "@shared/schema";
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

  // API Autenticazione
  
  // Registrazione nuovo utente
  app.post("/api/auth/register", async (req, res) => {
    try {
      // Validazione dei dati
      const result = insertUserSchema.safeParse(req.body);
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          success: false,
          message: validationError.message,
          errors: validationError.details 
        });
      }
      
      const userData = result.data;
      
      // Controlla se l'utente esiste già
      const existingUsername = await storage.getUserByUsername(userData.username);
      if (existingUsername) {
        return res.status(409).json({ 
          success: false,
          message: "Username già in uso" 
        });
      }
      
      const existingEmail = await storage.getUserByEmail(userData.email);
      if (existingEmail) {
        return res.status(409).json({ 
          success: false,
          message: "Email già registrata" 
        });
      }
      
      // Crea nuovo utente
      // Nota: in un'app reale, la password andrebbe hashata
      const newUser = await storage.createUser(userData);
      
      // Rimuovi la password dalla risposta
      const { password, ...userWithoutPassword } = newUser;
      
      return res.status(201).json({
        success: true,
        message: "Registrazione completata con successo",
        data: userWithoutPassword
      });
    } catch (error) {
      return handleError(error, res);
    }
  });
  
  // Login
  app.post("/api/auth/login", async (req, res) => {
    try {
      // Validazione dei dati di login
      const result = loginUserSchema.safeParse(req.body);
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          success: false,
          message: validationError.message,
          errors: validationError.details 
        });
      }
      
      const { username, password } = result.data;
      
      // Trova l'utente
      const user = await storage.getUserByUsername(username);
      if (!user || user.password !== password) {
        return res.status(401).json({ 
          success: false,
          message: "Credenziali non valide" 
        });
      }
      
      // Rimuovi la password dalla risposta
      const { password: _, ...userWithoutPassword } = user;
      
      // In un'applicazione reale, qui genereremmo un token JWT
      return res.status(200).json({
        success: true,
        message: "Login effettuato con successo",
        data: userWithoutPassword
      });
    } catch (error) {
      return handleError(error, res);
    }
  });
  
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

  // API Admin (protette, in un'app reale richiederebbero autenticazione)
  
  // Crea nuova risorsa
  app.post("/api/admin/resources", async (req, res) => {
    try {
      // Validazione dati risorsa
      const result = insertResourceSchema.safeParse(req.body);
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          success: false,
          message: validationError.message,
          errors: validationError.details 
        });
      }
      
      // Crea la risorsa
      const resource = await storage.createResource(result.data);
      
      return res.status(201).json({
        success: true,
        message: "Risorsa creata con successo",
        data: resource
      });
    } catch (error) {
      return handleError(error, res);
    }
  });
  
  // Aggiorna risorsa esistente
  app.put("/api/admin/resources/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ 
          success: false,
          message: "ID risorsa non valido" 
        });
      }
      
      // Validazione parziale dei dati (consentiamo aggiornamenti parziali)
      const result = insertResourceSchema.partial().safeParse(req.body);
      if (!result.success) {
        const validationError = fromZodError(result.error);
        return res.status(400).json({ 
          success: false,
          message: validationError.message,
          errors: validationError.details 
        });
      }
      
      // Aggiorna la risorsa
      const updatedResource = await storage.updateResource(id, result.data);
      if (!updatedResource) {
        return res.status(404).json({ 
          success: false,
          message: "Risorsa non trovata" 
        });
      }
      
      return res.status(200).json({
        success: true,
        message: "Risorsa aggiornata con successo",
        data: updatedResource
      });
    } catch (error) {
      return handleError(error, res);
    }
  });
  
  // Elimina risorsa
  app.delete("/api/admin/resources/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      if (isNaN(id)) {
        return res.status(400).json({ 
          success: false,
          message: "ID risorsa non valido" 
        });
      }
      
      const success = await storage.deleteResource(id);
      if (!success) {
        return res.status(404).json({ 
          success: false,
          message: "Risorsa non trovata" 
        });
      }
      
      return res.status(200).json({
        success: true,
        message: "Risorsa eliminata con successo"
      });
    } catch (error) {
      return handleError(error, res);
    }
  });
  
  // Ottieni tutti i messaggi di contatto (admin)
  app.get("/api/admin/contacts", async (_req, res) => {
    try {
      const contacts = await storage.getAllContacts();
      return res.status(200).json({ 
        success: true,
        data: contacts 
      });
    } catch (error) {
      return handleError(error, res);
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
