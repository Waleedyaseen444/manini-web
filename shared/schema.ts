import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const contactSubmissions = pgTable("contact_submissions", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  company: text("company"),
  industry: text("industry"),
  message: text("message").notNull(),
  submissionType: text("submission_type").notNull(), // "early_access", "partnership", "general"
  isNewsletterSubscribed: boolean("is_newsletter_subscribed").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const earlyAccessSignups = pgTable("early_access_signups", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  country: text("country"),
  referralSource: text("referral_source"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const communityStories = pgTable("community_stories", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  email: text("email").notNull(),
  location: text("location"),
  story: text("story").notNull(),
  challengesFaced: text("challenges_faced"),
  isPublic: boolean("is_public").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Zod schemas
export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertContactSubmissionSchema = createInsertSchema(contactSubmissions).omit({
  id: true,
  createdAt: true,
}).extend({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  company: z.string().optional(),
  industry: z.enum([
    "fintech",
    "banking",
    "technology", 
    "non-profit",
    "government",
    "education",
    "healthcare",
    "other"
  ]).optional(),
  message: z.string().min(10, "Please provide more details (minimum 10 characters)"),
  submissionType: z.enum(["early_access", "partnership", "general"]),
  isNewsletterSubscribed: z.boolean().default(false),
});

export const insertEarlyAccessSignupSchema = createInsertSchema(earlyAccessSignups).omit({
  id: true,
  createdAt: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  firstName: z.string().min(1, "First name is required").optional(),
  lastName: z.string().min(1, "Last name is required").optional(),
  country: z.string().optional(),
  referralSource: z.enum([
    "social_media",
    "word_of_mouth", 
    "search_engine",
    "partner_referral",
    "event",
    "other"
  ]).optional(),
});

export const insertCommunityStorySchema = createInsertSchema(communityStories).omit({
  id: true,
  createdAt: true,
}).extend({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Please enter a valid email address"),
  location: z.string().optional(),
  story: z.string().min(50, "Please share more about your story (minimum 50 characters)"),
  challengesFaced: z.string().optional(),
  isPublic: z.boolean().default(false),
});

// TypeScript types
export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export type InsertContactSubmission = z.infer<typeof insertContactSubmissionSchema>;
export type ContactSubmission = typeof contactSubmissions.$inferSelect;

export type InsertEarlyAccessSignup = z.infer<typeof insertEarlyAccessSignupSchema>;
export type EarlyAccessSignup = typeof earlyAccessSignups.$inferSelect;

export type InsertCommunityStory = z.infer<typeof insertCommunityStorySchema>;
export type CommunityStory = typeof communityStories.$inferSelect;
