import { users, type User, type InsertUser, resources, type Resource, type InsertResource, contacts, type Contact, type InsertContact } from "@shared/schema";

// Tipi per il layer di memorizzazione
export interface IStorage {
  // Utenti
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Risorse
  createResource(resource: InsertResource): Promise<Resource>;
  getResource(id: number): Promise<Resource | undefined>;
  getResourcesByCategory(category: string): Promise<Resource[]>;
  getAllResources(): Promise<Resource[]>;
  updateResource(id: number, resource: Partial<InsertResource>): Promise<Resource | undefined>;
  deleteResource(id: number): Promise<boolean>;
  
  // Contatti
  createContact(contact: InsertContact): Promise<Contact>;
  getAllContacts(): Promise<Contact[]>;
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private resources: Map<number, Resource>;
  private contacts: Map<number, Contact>;
  
  private currentUserId: number;
  private currentResourceId: number;
  private currentContactId: number;

  constructor() {
    // Inizializzazione mappe di dati
    this.users = new Map();
    this.resources = new Map();
    this.contacts = new Map();
    
    // Contatori ID
    this.currentUserId = 1;
    this.currentResourceId = 1;
    this.currentContactId = 1;
    
    // Aggiungiamo alcuni dati di esempio per le risorse
    this.addSampleResources();
  }

  // Metodi per utenti
  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }
  
  async getUserByEmail(email: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.email === email,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentUserId++;
    const createdAt = new Date();
    
    // Crea l'utente con valori null espliciti dove richiesto
    const user: User = { 
      ...insertUser, 
      id, 
      role: 'user', 
      createdAt,
      fullName: insertUser.fullName || null,  // Gestione esplicita di null
    };
    
    this.users.set(id, user);
    return user;
  }

  // Metodi per le risorse
  async createResource(resource: InsertResource): Promise<Resource> {
    const id = this.currentResourceId++;
    const createdAt = new Date();
    const updatedAt = new Date();
    
    // Crea la risorsa con valori null espliciti dove richiesto
    const newResource: Resource = { 
      ...resource, 
      id, 
      createdAt, 
      updatedAt,
      author: resource.author || null,  // Gestione esplicita di null
    };
    
    this.resources.set(id, newResource);
    return newResource;
  }

  async getResource(id: number): Promise<Resource | undefined> {
    return this.resources.get(id);
  }

  async getResourcesByCategory(category: string): Promise<Resource[]> {
    return Array.from(this.resources.values()).filter(
      (resource) => resource.category === category,
    );
  }

  async getAllResources(): Promise<Resource[]> {
    return Array.from(this.resources.values());
  }

  async updateResource(id: number, resource: Partial<InsertResource>): Promise<Resource | undefined> {
    const existingResource = this.resources.get(id);
    if (!existingResource) {
      return undefined;
    }
    
    // Aggiorna la risorsa mantenendo i valori null dove necessario
    const updatedResource: Resource = {
      ...existingResource,
      ...resource,
      updatedAt: new Date(),
      // Mantieni il valore author esistente se non specificato
      author: resource.author !== undefined ? (resource.author || null) : existingResource.author,
    };
    
    this.resources.set(id, updatedResource);
    return updatedResource;
  }

  async deleteResource(id: number): Promise<boolean> {
    return this.resources.delete(id);
  }

  // Metodi per contatti
  async createContact(contact: InsertContact): Promise<Contact> {
    const id = this.currentContactId++;
    const createdAt = new Date();
    const newContact: Contact = { ...contact, id, createdAt };
    this.contacts.set(id, newContact);
    return newContact;
  }

  async getAllContacts(): Promise<Contact[]> {
    return Array.from(this.contacts.values());
  }
  
  // Metodo privato per aggiungere dati iniziali di esempio
  private addSampleResources() {
    // Minacce
    const threatsSamples = [
      {
        title: "Phishing: Come riconoscere gli attacchi",
        description: "Una guida completa per identificare e prevenire gli attacchi di phishing.",
        content: "Il phishing è una delle minacce più comuni nel panorama della sicurezza informatica...",
        category: "minacce",
        author: "Team Cyber Aware"
      },
      {
        title: "Ransomware: Proteggere i propri dati",
        description: "Strategie efficaci per proteggersi dagli attacchi ransomware.",
        content: "I ransomware sono malware che criptano i dati delle vittime e chiedono un riscatto per la decrittazione...",
        category: "minacce",
        author: "Team Cyber Aware"
      }
    ];
    
    // Sicurezza
    const securitySamples = [
      {
        title: "Password sicure: Guida completa",
        description: "Come creare e gestire password sicure per proteggere i propri account.",
        content: "Una password sicura è il primo passo verso la protezione dei propri dati online...",
        category: "sicurezza",
        author: "Team Cyber Aware"
      },
      {
        title: "Autenticazione a due fattori",
        description: "Perché l'autenticazione a due fattori è essenziale per la sicurezza online.",
        content: "L'autenticazione a due fattori (2FA) aggiunge un livello di sicurezza supplementare...",
        category: "sicurezza",
        author: "Team Cyber Aware"
      }
    ];
    
    // Risorse educative
    const educationalSamples = [
      {
        title: "Corso base di sicurezza informatica",
        description: "Un corso introduttivo alla sicurezza informatica per principianti.",
        content: "Questo corso copre i concetti fondamentali della sicurezza informatica...",
        category: "risorse",
        author: "Team Cyber Aware"
      },
      {
        title: "Guide alla protezione dei dispositivi mobili",
        description: "Come proteggere smartphone e tablet da minacce informatiche.",
        content: "I dispositivi mobili sono particolarmente vulnerabili agli attacchi informatici...",
        category: "risorse",
        author: "Team Cyber Aware"
      }
    ];
    
    // Notizie
    const newsSamples = [
      {
        title: "Nuova vulnerabilità scoperta nel browser XYZ",
        description: "Gli esperti di sicurezza hanno identificato una grave falla di sicurezza nel browser XYZ.",
        content: "La vulnerabilità, identificata come CVE-2023-XXXXX, potrebbe permettere a malintenzionati di eseguire codice da remoto...",
        category: "notizie",
        author: "Team Cyber Aware"
      },
      {
        title: "Aumentano gli attacchi di phishing durante lo shopping online",
        description: "Una nuova ondata di attacchi di phishing prende di mira gli acquirenti online.",
        content: "Con l'avvicinarsi delle festività, i criminali informatici intensificano le campagne di phishing...",
        category: "notizie",
        author: "Team Cyber Aware"
      }
    ];
    
    // Aggiungiamo tutti i dati di esempio
    [...threatsSamples, ...securitySamples, ...educationalSamples, ...newsSamples].forEach(sample => {
      this.createResource(sample as InsertResource);
    });
  }
}

export const storage = new MemStorage();
