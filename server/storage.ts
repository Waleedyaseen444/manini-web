import { 
  type User, 
  type InsertUser,
  type ContactSubmission,
  type InsertContactSubmission,
  type EarlyAccessSignup,
  type InsertEarlyAccessSignup,
  type CommunityStory,
  type InsertCommunityStory
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Contact submission methods
  createContactSubmission(submission: InsertContactSubmission): Promise<ContactSubmission>;
  getContactSubmissions(): Promise<ContactSubmission[]>;
  getContactSubmissionsByType(type: string): Promise<ContactSubmission[]>;
  
  // Early access signup methods
  createEarlyAccessSignup(signup: InsertEarlyAccessSignup): Promise<EarlyAccessSignup>;
  getEarlyAccessSignups(): Promise<EarlyAccessSignup[]>;
  getEarlyAccessSignupByEmail(email: string): Promise<EarlyAccessSignup | undefined>;
  getEarlyAccessCount(): Promise<number>;
  
  // Community story methods
  createCommunityStory(story: InsertCommunityStory): Promise<CommunityStory>;
  getCommunityStories(): Promise<CommunityStory[]>;
  getPublicCommunityStories(): Promise<CommunityStory[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contactSubmissions: Map<string, ContactSubmission>;
  private earlyAccessSignups: Map<string, EarlyAccessSignup>;
  private communityStories: Map<string, CommunityStory>;

  constructor() {
    this.users = new Map();
    this.contactSubmissions = new Map();
    this.earlyAccessSignups = new Map();
    this.communityStories = new Map();
  }

  // User methods
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  // Contact submission methods
  async createContactSubmission(insertSubmission: InsertContactSubmission): Promise<ContactSubmission> {
    const id = randomUUID();
    const submission: ContactSubmission = {
      ...insertSubmission,
      id,
      createdAt: new Date(),
      phone: insertSubmission.phone || null,
      company: insertSubmission.company || null,
      industry: insertSubmission.industry || null,
      isNewsletterSubscribed: insertSubmission.isNewsletterSubscribed || null,
    };
    this.contactSubmissions.set(id, submission);
    return submission;
  }

  async getContactSubmissions(): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getContactSubmissionsByType(type: string): Promise<ContactSubmission[]> {
    return Array.from(this.contactSubmissions.values())
      .filter(submission => submission.submissionType === type)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  // Early access signup methods
  async createEarlyAccessSignup(insertSignup: InsertEarlyAccessSignup): Promise<EarlyAccessSignup> {
    const id = randomUUID();
    const signup: EarlyAccessSignup = {
      ...insertSignup,
      id,
      createdAt: new Date(),
      firstName: insertSignup.firstName || null,
      lastName: insertSignup.lastName || null,
      country: insertSignup.country || null,
      referralSource: insertSignup.referralSource || null,
    };
    this.earlyAccessSignups.set(id, signup);
    return signup;
  }

  async getEarlyAccessSignups(): Promise<EarlyAccessSignup[]> {
    return Array.from(this.earlyAccessSignups.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getEarlyAccessSignupByEmail(email: string): Promise<EarlyAccessSignup | undefined> {
    return Array.from(this.earlyAccessSignups.values()).find(
      (signup) => signup.email === email,
    );
  }

  async getEarlyAccessCount(): Promise<number> {
    return this.earlyAccessSignups.size;
  }

  // Community story methods
  async createCommunityStory(insertStory: InsertCommunityStory): Promise<CommunityStory> {
    const id = randomUUID();
    const story: CommunityStory = {
      ...insertStory,
      id,
      createdAt: new Date(),
      location: insertStory.location || null,
      challengesFaced: insertStory.challengesFaced || null,
      isPublic: insertStory.isPublic || null,
    };
    this.communityStories.set(id, story);
    return story;
  }

  async getCommunityStories(): Promise<CommunityStory[]> {
    return Array.from(this.communityStories.values())
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }

  async getPublicCommunityStories(): Promise<CommunityStory[]> {
    return Array.from(this.communityStories.values())
      .filter(story => story.isPublic)
      .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  }
}

export const storage = new MemStorage();
