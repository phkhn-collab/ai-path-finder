import { db } from "./db";
import { topics, type Topic, type InsertTopic, type UpdateTopicProgressRequest } from "@shared/schema";
import { eq, asc } from "drizzle-orm";

export interface IStorage {
  getTopics(): Promise<Topic[]>;
  getTopic(id: number): Promise<Topic | undefined>;
  createTopic(topic: InsertTopic): Promise<Topic>;
  updateTopicProgress(id: number, updates: UpdateTopicProgressRequest): Promise<Topic>;
  clearTopics(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getTopics(): Promise<Topic[]> {
    return await db.select().from(topics).orderBy(asc(topics.day));
  }

  async getTopic(id: number): Promise<Topic | undefined> {
    const [topic] = await db.select().from(topics).where(eq(topics.id, id));
    return topic;
  }

  async createTopic(insertTopic: InsertTopic): Promise<Topic> {
    const [topic] = await db.insert(topics).values(insertTopic).returning();
    return topic;
  }

  async updateTopicProgress(id: number, updates: UpdateTopicProgressRequest): Promise<Topic> {
    const [updated] = await db.update(topics)
      .set(updates)
      .where(eq(topics.id, id))
      .returning();
    return updated;
  }
  
  async clearTopics(): Promise<void> {
    await db.delete(topics);
  }
}

export const storage = new DatabaseStorage();
